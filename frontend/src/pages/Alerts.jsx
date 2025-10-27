import React, { useState, useEffect } from 'react';

const API_BASE_URL = "http://127.0.0.1:8000";

function Alerts() {
  const [alerts, setAlerts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchAlerts = async () => {
    setIsLoading(true); setError(null);
    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/alerts`);
      if (!response.ok) { throw new Error(`HTTP error! status: ${response.status}`); }
      const data = await response.json(); setAlerts(data);
    } catch (error) {
      console.error("Failed to fetch alerts:", error);
      setError("Failed to load alerts. Please try again.");
    } finally { setIsLoading(false); }
  };

  useEffect(() => { fetchAlerts(); }, []);

  const handleAcknowledge = async (alertId) => {
    try {
      const response = await fetch(`${API_BASE_URL}/alerts/${alertId}/acknowledge`, { method: 'POST', });
      if (!response.ok) { throw new Error('Failed to acknowledge alert'); }
      fetchAlerts(); // Refresh list
    } catch (error) {
      console.error("Failed to acknowledge alert:", error);
      alert("Could not acknowledge the alert. Please try again.");
    }
  };

  const getAlertStyle = (status) => status === 'new' ? 'border-red-500 bg-red-50' : 'border-green-500 bg-green-50';
  const getAlertBadge = (status) => status === 'new' ? 'bg-red-500 text-white' : 'bg-green-500 text-white';

  return (
    <div className="h-full w-full bg-gray-50 p-8 flex flex-col">
      <div className="flex justify-between items-center mb-8">
        <h2 className="text-4xl font-bold text-[#1a9b8e]">System Alerts</h2>
        <button onClick={fetchAlerts} disabled={isLoading}
          className="bg-[#1a9b8e] text-white px-6 py-3 rounded-full font-semibold text-lg hover:bg-[#0d7a70] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:bg-gray-400">
          {isLoading ? 'Refreshing...' : 'Refresh Alerts'}
        </button>
      </div>

      <div className="flex-1 bg-white rounded-3xl shadow-xl p-8 border-2 border-[#1a9b8e] overflow-auto">
        {isLoading ? ( /* Loading Spinner */ <div className="flex flex-col items-center justify-center h-full"><div className="animate-spin rounded-full h-16 w-16 border-b-4 border-[#1a9b8e] mb-4"></div><p className="text-[#1a9b8e] text-lg font-semibold">Loading alerts...</p></div>)
         : error ? ( /* Error Message */ <div className="flex flex-col items-center justify-center h-full"><svg className="w-16 h-16 text-red-500 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg><p className="text-red-500 text-lg">{error}</p><button onClick={fetchAlerts} className="mt-4 bg-[#1a9b8e] text-white px-6 py-2 rounded-full hover:bg-[#0d7a70]">Retry</button></div>)
         : alerts.length === 0 ? ( /* No Alerts Message */ <div className="flex flex-col items-center justify-center h-full"><svg className="w-24 h-24 text-gray-300 mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V5a2 2 0 10-4 0v.341C7.67 6.165 6 8.388 6 11v3.159c0 .538-.214 1.055-.595 1.436L4 17h5m6 0v1a3 3 0 11-6 0v-1m6 0H9" /></svg><p className="text-gray-500 text-xl font-semibold">No alerts to display</p><p className="text-gray-400 mt-2">All clear! No system alerts at this time.</p></div>)
         : ( /* Alerts List */ <div className="space-y-4"> {alerts.map((alert) => (<div key={alert.id} className={`p-6 rounded-2xl border-l-8 ${getAlertStyle(alert.status)} shadow-md hover:shadow-lg transition-all duration-300`}><div className="flex justify-between items-start"><div className="flex-1"><div className="flex items-center gap-3 mb-2"><span className={`px-3 py-1 rounded-full text-xs font-bold ${getAlertBadge(alert.status)}`}>{alert.status === 'new' ? 'NEW' : 'ACKNOWLEDGED'}</span><span className="text-sm text-gray-500 font-medium">{new Date(alert.timestamp).toLocaleString('en-US', { year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}</span></div><p className="text-lg font-semibold text-gray-800 leading-relaxed">{alert.message}</p></div>{alert.status === 'new' && (<button onClick={() => handleAcknowledge(alert.id)} className="ml-4 bg-[#1a9b8e] text-white px-5 py-2 rounded-full font-semibold hover:bg-[#0d7a70] transition-all duration-300 shadow-md hover:shadow-lg transform hover:scale-105 flex items-center gap-2"><svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>Acknowledge</button>)}</div></div>))}</div>)}
      </div>
    </div>
  );
}
export default Alerts;