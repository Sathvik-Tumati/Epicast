import React, { useState, useEffect } from 'react';
import ZoneMap from '../components/ZoneMap';

const API_BASE_URL = "http://127.0.0.1:8000";

function Dashboard() {
  const [zones, setZones] = useState([]);
  const [stats, setStats] = useState({ activeCases: 0, recordedCases: 0, newAlerts: 0, deaths: 0 });
  const [isMapLoading, setIsMapLoading] = useState(true);
  const [isStatsLoading, setIsStatsLoading] = useState(true);
  const [mapError, setMapError] = useState(null);
  const [statsError, setStatsError] = useState(null);

  // --- Fetching functions (fetchZones, fetchStats) remain unchanged ---
  const fetchZones = async () => {
    setIsMapLoading(true); setMapError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/zones`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json(); setZones(data);
    } catch (error) {
      console.error("Failed to fetch zone data:", error);
      setMapError("Failed to load map data. Ensure backend is running & try again.");
    } finally { setIsMapLoading(false); }
  };

  const fetchStats = async () => {
    setIsStatsLoading(true); setStatsError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/stats`);
      if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
      const data = await response.json(); setStats(data);
    } catch (error) {
      console.error("Failed to fetch stats data:", error);
      setStatsError("Failed to load stats.");
    } finally { setIsStatsLoading(false); }
  };

  useEffect(() => { fetchZones(); fetchStats(); }, []);
  const handleRefresh = () => { fetchZones(); fetchStats(); };

  return (
    // Ensure the main container allows content to grow vertically
    <div className="h-full w-full bg-gray-50 p-6 flex flex-col overflow-hidden"> {/* Changed overflow-auto to overflow-hidden */}

      {/* Stats Cards (remain the same) */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {/* ... Stat Card divs ... */}
         <div className="bg-gradient-to-br from-red-500 to-red-600 text-white rounded-3xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-2">Active Cases</h3>
          <p className="text-4xl font-bold">{isStatsLoading ? '...' : stats.activeCases}</p>
        </div>
        <div className="bg-gradient-to-br from-green-500 to-green-600 text-white rounded-3xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-2">Recorded Cases</h3>
          <p className="text-4xl font-bold">{isStatsLoading ? '...' : stats.recordedCases}</p>
        </div>
        <div className="bg-gradient-to-br from-purple-500 to-purple-600 text-white rounded-3xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-2">New Alerts</h3>
          <p className="text-4xl font-bold">{isStatsLoading ? '...' : stats.newAlerts}</p>
        </div>
        <div className="bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-3xl p-6 shadow-xl">
          <h3 className="text-lg font-semibold mb-2">Deaths</h3>
          <p className="text-4xl font-bold">{isStatsLoading ? '...' : stats.deaths}</p>
        </div>
      </div>
      {statsError && <p className="text-center text-red-500 mb-4">{statsError}</p>}

      {/* Map Area Card - Make it grow to fill remaining space */}
      {/* Ensure this card itself is a flex container allowing its children to grow */}
      <div className="flex-1 bg-white rounded-3xl shadow-xl p-6 border-2 border-[#1a9b8e] flex flex-col min-h-0"> {/* Added min-h-0 */}
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-2xl font-bold text-[#1a9b8e]">Geospatial Risk Zones</h3>
          <button onClick={handleRefresh} disabled={isMapLoading || isStatsLoading}
            className="w-auto bg-[#1a9b8e] text-white py-3 px-6 rounded-full font-bold text-lg hover:bg-[#0d7a70] transition-all duration-300 shadow-lg disabled:bg-gray-400">
            {(isMapLoading || isStatsLoading) ? 'Refreshing...' : 'Refresh All'}
          </button>
        </div>

        {/* Map Container - Remove min-height and rely on flex-1 */}
        {/* Ensure this container can stretch within its flex parent */}
        <div className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 rounded-2xl border-2 border-dashed border-gray-300 relative"> {/* Removed min-h-[50vh], kept relative */}
          {isMapLoading ? (<p className="absolute inset-0 flex items-center justify-center text-gray-500">Loading Map Data...</p>)
           : mapError ? (<p className="absolute inset-0 flex items-center justify-center text-red-500">{mapError}</p>)
           // ZoneMap component's internal MapContainer needs height: 100% to fill this div
           : (<ZoneMap zones={zones} />)}
        </div>
      </div>
    </div>
  );
}
export default Dashboard;