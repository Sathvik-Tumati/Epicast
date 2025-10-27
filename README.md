# EpiCast: Disease Outbreak Intelligence System 🏥🦠

EpiCast is a web application designed for reporting, visualizing, alerting, and forecasting communicable disease outbreaks using geospatial analysis. It helps public health officials and clinics track disease spread, identify high-risk areas, and receive timely alerts.



---

## ✨ Key Features

* **Geospatial Dashboard:** An interactive map displaying clinics/hospitals color-coded into **Red**, **Yellow**, and **Green** risk zones based on recent case reports and population density within a defined radius (e.g., 5km). Uses Leaflet.js.
* **Case Reporting:** Simple interface for authorized users (clinics/hospitals) to report new cases of communicable diseases.
* **Automated Alerting:** Automatically generates alerts when high-risk "Red Zones" (clusters) are detected. Includes a dedicated page to view and acknowledge alerts.
* **Time-Series Forecasting:** Predicts the potential trend of disease cases for the next 7 days based on historical reported data using a simple linear regression model. Visualized with Chart.js.
* **Dynamic Statistics:** Displays key summary statistics (active cases, total cases, new alerts, deaths) on the dashboard.
* **Persistent Storage:** Uses SQLite for reliable data storage for reports and alerts.
* **Authentication:** Uses Firebase Authentication for user login and signup.

---

## 🛠️ Tech Stack

* **Backend:**
    * Python 3.x
    * FastAPI (Web Framework)
    * Uvicorn (ASGI Server)
    * SQLite3 (Database)
    * Pandas (Data Handling)
    * Scikit-learn (Forecasting Model)
* **Frontend:**
    * React (Vite Toolchain)
    * React Router (Navigation)
    * Tailwind CSS (Styling)
    * Leaflet & React Leaflet (Mapping)
    * Chart.js & React Chartjs 2 (Charting)
* **Authentication:**
    * Firebase Authentication

---

## ⚙️ Setup & Installation

**Prerequisites:**
* Node.js (v18+ recommended) & npm
* Python (v3.8+ recommended) & pip
* Git

**1. Clone the Repository:**

git clone [https://github.com/Darshini-04/HC_04.git](https://github.com/Darshini-04/HC_04.git)
cd HC_04

**2. Backend Setup:**

# Navigate to the backend folder
cd backend # Or wherever your main.py is located

# Create and activate a virtual environment (recommended)
python -m venv venv
source venv/bin/activate # On Windows use `venv\Scripts\activate`

# Install Python dependencies
pip install fastapi uvicorn sqlite3 pandas numpy scikit-learn pydantic

**3. Frontend Setup:**

# Navigate to the frontend folder
cd ../frontend # Or wherever your epicast-final code is located

# Install Node.js dependencies
npm install

**Running the Application**

You need to run both the backend and frontend servers simultaneously.

**1. Run the Backend Server:**

Open a terminal in the backend folder.

Activate the virtual environment (source venv/bin/activate).

**Start the server:**

**uvicorn main:app --reload**

The backend will be running at http://127.0.0.1:8000.

**2. Run the Frontend Server:**

Open a separate terminal in the frontend folder.

Start the development server:

**npm run dev**

The frontend will open automatically in your browser, usually at http://localhost:5173.
