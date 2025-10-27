# main.py (Refined Version)

import os
import sqlite3
import math
import random # For timestamp simulation
import pandas as pd
import numpy as np
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from sklearn.linear_model import LinearRegression # Needed for forecasting
from datetime import datetime, timedelta
from typing import List

# --- Configuration & Global Objects ---
DB_FILE = "outbreak_data.db"
ZONE_RADIUS_KM = 5.0

app = FastAPI(
    title="Complete Outbreak Intelligence API",
    description="Provides geospatial zoning, alerting, forecasting, and stats from a persistent database.",
    version="10.1.0" # Incremented version
)
app.add_middleware(CORSMiddleware, allow_origins=["*"], allow_credentials=True, allow_methods=["*"], allow_headers=["*"])

# --- Area Data with Coordinates ---
DUMMY_AREA_DATA = {
    "clinic-001": {"area_name": "Downtown Central", "lat": 17.3850, "lon": 78.4867, "population_density": 8500, "state": "North State"},
    "hospital-A": {"area_name": "Suburban West", "lat": 17.4200, "lon": 78.4367, "population_density": 2300, "state": "North State"},
    "clinic-007": {"area_name": "Industrial Park", "lat": 17.3510, "lon": 78.5535, "population_density": 950, "state": "South State"},
    "metro-hosp": {"area_name": "Metro General", "lat": 17.3580, "lon": 78.5595, "population_density": 12000, "state": "South State"}
}

# --- Database Setup ---
def init_db():
    with sqlite3.connect(DB_FILE) as conn:
        cursor = conn.cursor()
        cursor.execute("CREATE TABLE IF NOT EXISTS reports (id INTEGER PRIMARY KEY, type TEXT, area_id TEXT, disease_name TEXT, count INTEGER, timestamp TEXT)")
        cursor.execute("CREATE TABLE IF NOT EXISTS alerts (id INTEGER PRIMARY KEY, area_id TEXT, disease_name TEXT, message TEXT, status TEXT DEFAULT 'new', timestamp TEXT)")
        conn.commit()

@app.on_event("startup")
def startup_event():
    init_db()
    print("✅ API is ready. Database connected.")

# --- Geospatial Helper ---
def haversine_distance(lat1, lon1, lat2, lon2):
    R = 6371; phi1, phi2 = math.radians(lat1), math.radians(lat2); delta_phi = math.radians(lat2 - lat1); delta_lambda = math.radians(lon2 - lon1)
    a = math.sin(delta_phi / 2)**2 + math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda / 2)**2
    return R * 2 * math.atan2(math.sqrt(a), math.sqrt(1 - a))

# --- Reporting Endpoints ---
class ClinicCaseReport(BaseModel): area_id: str; disease_name: str; case_count: int
# NEW Data model for death reports
class ClinicDeathReport(BaseModel): area_id: str; disease_name: str; death_count: int

@app.post("/report_case", status_code=202, tags=["1. Reporting"])
async def report_case(report: ClinicCaseReport):
    """Saves a new case report with simulated timestamp for demo."""
    with sqlite3.connect(DB_FILE) as conn:
        # --- TEMPORARY MODIFICATION FOR HACKATHON ---
        random_day_offset = random.randint(0, 2)
        simulated_timestamp = (datetime.utcnow() - timedelta(days=random_day_offset)).isoformat()
        # --- END TEMPORARY MODIFICATION ---
        conn.execute("INSERT INTO reports (type, area_id, disease_name, count, timestamp) VALUES (?, ?, ?, ?, ?)",
                     ("case", report.area_id, report.disease_name, report.case_count, simulated_timestamp))
    return {"message": "Case report saved."}

# NEW Endpoint to report deaths
@app.post("/report_death", status_code=202, tags=["1. Reporting"])
async def report_death(report: ClinicDeathReport):
    """Saves a new death report."""
    with sqlite3.connect(DB_FILE) as conn:
        # Using current time for deaths, but could simulate if needed
        timestamp = datetime.utcnow().isoformat()
        conn.execute("INSERT INTO reports (type, area_id, disease_name, count, timestamp) VALUES (?, ?, ?, ?, ?)",
                     ("death", report.area_id, report.disease_name, report.death_count, timestamp))
    return {"message": "Death report saved."}

# --- Zone Calculation & Alerting Endpoint (Unchanged) ---
@app.get("/dashboard/zones", tags=["2. Dashboard & Zones"])
async def get_risk_zones():
    zones = []
    seven_days_ago = (datetime.utcnow() - timedelta(days=7)).isoformat()
    with sqlite3.connect(DB_FILE) as conn:
        conn.row_factory = sqlite3.Row
        # Fetch only unique combinations needed for clustering logic
        recent_reports = conn.execute("SELECT DISTINCT area_id, disease_name FROM reports WHERE type = 'case' AND timestamp >= ?", (seven_days_ago,)).fetchall()

    # Create a set for faster lookup of reported (area_id, disease) pairs
    reported_set = {(r['area_id'], r['disease_name']) for r in recent_reports}

    processed_zones = set() # Keep track of zones already added to avoid duplicates if multiple diseases cause a Red Zone in one area

    for report in recent_reports:
        source_area_id, disease = report['area_id'], report['disease_name']
        
        if (source_area_id, disease) in processed_zones:
             continue # Already processed this combination

        source_location = DUMMY_AREA_DATA.get(source_area_id)
        if not source_location: continue

        cluster_count = 0
        nearby_clinics_reporting = []
        for other_area_id, other_location in DUMMY_AREA_DATA.items():
            if source_area_id == other_area_id: continue
            # Check if the other clinic reported the *same disease* recently
            if (other_area_id, disease) in reported_set:
                 distance = haversine_distance(source_location['lat'], source_location['lon'], other_location['lat'], other_location['lon'])
                 if distance <= ZONE_RADIUS_KM:
                    cluster_count += 1
                    nearby_clinics_reporting.append(other_location.get('area_name', other_area_id)) # Store names for potential alert message enhancement

        population_density = source_location['population_density']
        zone_color = "Green"
        if (population_density > 5000 and cluster_count >= 1) or cluster_count >= 2: zone_color = "Red"
        elif (population_density > 2000 and cluster_count >= 1) or (population_density > 8000): zone_color = "Yellow"

        if zone_color == "Red":
            nearby_clinics_str = ", ".join(nearby_clinics_reporting) if nearby_clinics_reporting else "nearby facilities"
            message = (f"Red Zone Alert: High risk cluster of '{disease}' detected near {source_location['area_name']}. "
                       f"Reports also from: {nearby_clinics_str}. Assistance may be required.")
            with sqlite3.connect(DB_FILE) as conn_alert: # Use separate connection context for safety within loop
                res = conn_alert.execute("SELECT id FROM alerts WHERE area_id = ? AND disease_name = ? AND status = 'new'", (source_area_id, disease)).fetchone()
                if not res: conn_alert.execute("INSERT INTO alerts (area_id, disease_name, message, timestamp) VALUES (?, ?, ?, ?)", (source_area_id, disease, message, datetime.utcnow().isoformat()))

        zones.append({"area_id": source_area_id, "area_name": source_location['area_name'], "lat": source_location['lat'], "lon": source_location['lon'], "zone_color": zone_color, "disease_in_cluster": disease, "nearby_reporting_clinics": cluster_count})
        processed_zones.add((source_area_id, disease)) # Mark as processed

    # Add Green zones for areas that reported recently but didn't trigger Yellow/Red
    all_recent_area_ids = {r['area_id'] for r in recent_reports}
    zones_added_ids = {z['area_id'] for z in zones}
    for area_id in all_recent_area_ids:
        if area_id not in zones_added_ids:
            location = DUMMY_AREA_DATA.get(area_id)
            if location:
                 zones.append({"area_id": area_id, "area_name": location['area_name'], "lat": location['lat'], "lon": location['lon'], "zone_color": "Green", "disease_in_cluster": "N/A", "nearby_reporting_clinics": 0})


    return zones


# --- Alerts Endpoints (Unchanged) ---
class Alert(BaseModel): id: int; area_id: str; disease_name: str; message: str; status: str; timestamp: str
@app.get("/dashboard/alerts", response_model=List[Alert], tags=["3. Alerts"])
async def get_alerts():
    with sqlite3.connect(DB_FILE) as conn:
        conn.row_factory = sqlite3.Row
        alerts = conn.execute("SELECT * FROM alerts ORDER BY timestamp DESC").fetchall()
        return [dict(alert) for alert in alerts]

@app.post("/alerts/{alert_id}/acknowledge", status_code=200, tags=["3. Alerts"])
async def acknowledge_alert(alert_id: int):
    with sqlite3.connect(DB_FILE) as conn:
        conn.execute("UPDATE alerts SET status = 'acknowledged' WHERE id = ?", (alert_id,))
    return {"message": f"Alert {alert_id} has been acknowledged."}

# --- Forecasting Endpoint (Unchanged) ---
@app.get("/dashboard/forecast/{disease_name}", tags=["4. Forecasting"])
async def get_disease_forecast(disease_name: str):
    with sqlite3.connect(DB_FILE) as conn:
        df = pd.read_sql_query("SELECT timestamp, count FROM reports WHERE type = 'case' AND disease_name = ? ORDER BY timestamp", conn, params=(disease_name,))
    if df.empty: return {"error": "No historical data for this disease."}

    df['timestamp'] = pd.to_datetime(df['timestamp']); daily_counts = df.set_index('timestamp').resample('D')['count'].sum().fillna(0)
    X = np.arange(len(daily_counts)).reshape(-1, 1); y = daily_counts.values
    if len(y) < 2: return {"error": "Not enough data (at least 2 days required)."}

    model = LinearRegression(); model.fit(X, y)
    future_days = np.arange(len(daily_counts), len(daily_counts) + 7).reshape(-1, 1); forecasted_values = np.maximum(0, model.predict(future_days)).round().astype(int)

    historical_labels = daily_counts.index.strftime('%Y-%m-%d').tolist(); forecast_start_date = daily_counts.index.max() + timedelta(days=1)
    forecast_labels = pd.date_range(start=forecast_start_date, periods=7).strftime('%Y-%m-%d').tolist()

    return {"historical_labels": historical_labels, "historical_data": y.tolist(), "forecast_labels": forecast_labels, "forecast_data": forecasted_values.tolist()}

# --- Helper Endpoints (Unchanged) ---
@app.get("/dashboard/areas", tags=["5. Helpers"])
async def get_all_areas():
    return DUMMY_AREA_DATA

@app.get("/dashboard/filters", tags=["5. Helpers"])
async def get_filter_options():
    with sqlite3.connect(DB_FILE) as conn:
        diseases = conn.execute("SELECT DISTINCT disease_name FROM reports ORDER BY disease_name").fetchall()
    return {"diseases": [d[0] for d in diseases]}

@app.get("/dashboard/stats", tags=["5. Helpers"])
async def get_dashboard_stats():
    with sqlite3.connect(DB_FILE) as conn:
        cursor = conn.cursor()
        total_cases = cursor.execute("SELECT SUM(count) FROM reports WHERE type = 'case'").fetchone()[0] or 0
        total_deaths = cursor.execute("SELECT SUM(count) FROM reports WHERE type = 'death'").fetchone()[0] or 0
        new_alerts = cursor.execute("SELECT COUNT(id) FROM alerts WHERE status = 'new'").fetchone()[0] or 0
        seven_days_ago = (datetime.utcnow() - timedelta(days=7)).isoformat()
        active_cases = cursor.execute("SELECT SUM(count) FROM reports WHERE type = 'case' AND timestamp >= ?", (seven_days_ago,)).fetchone()[0] or 0
    return {"activeCases": active_cases, "recordedCases": total_cases, "newAlerts": new_alerts, "deaths": total_deaths}