import React, { useState, useEffect } from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

const API_BASE_URL = "http://127.0.0.1:8000";

function Forecasting() {
  const [diseases, setDiseases] = useState([]);
  const [selectedDisease, setSelectedDisease] = useState('');
  const [chartData, setChartData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchDiseases = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/dashboard/filters`);
        const data = await response.json();
        setDiseases(data.diseases || []);
        if (data.diseases && data.diseases.length > 0) { setSelectedDisease(data.diseases[0]); }
      } catch (err) {
        console.error("Failed to fetch filter options:", err);
        setError("Could not load disease list from backend.");
      }
    };
    fetchDiseases();
  }, []);

  const handleGenerateForecast = async () => {
    if (!selectedDisease) { setError('Please select a disease.'); return; }
    setIsLoading(true); setError(''); setChartData(null);

    try {
      const response = await fetch(`${API_BASE_URL}/dashboard/forecast/${selectedDisease}`);
      const data = await response.json();
      if (data.error) { setError(data.error); return; }

      const allLabels = [...data.historical_labels, ...data.forecast_labels];
      const historicalDataset = [...data.historical_data, ...Array(data.forecast_data.length).fill(null)];
      const forecastDataset = [...Array(data.historical_data.length).fill(null), ...data.forecast_data];

      setChartData({
        labels: allLabels,
        datasets: [
          { label: 'Historical Daily Cases', data: historicalDataset, borderColor: '#1a9b8e', backgroundColor: 'rgba(26, 155, 142, 0.2)', fill: true, tension: 0.1 },
          { label: 'Forecasted Daily Cases (7 Days)', data: forecastDataset, borderColor: '#d9534f', backgroundColor: 'rgba(217, 83, 79, 0.2)', borderDash: [5, 5] },
        ],
      });
    } catch (err) {
      setError('An error occurred. Ensure backend is running and has data.');
      console.error(err);
    } finally { setIsLoading(false); }
  };

  const chartOptions = { responsive: true, maintainAspectRatio: false, plugins: { legend: { position: 'top' }, title: { display: true, text: `Case Forecast for ${selectedDisease}`, font: { size: 18 } } }, scales: { y: { beginAtZero: true, title: { display: true, text: 'Number of Cases' } }, x: { title: { display: true, text: 'Date' } } } };

  return (
    <div className="h-full w-full bg-gray-50 flex items-center justify-center p-8">
      <div className="w-full max-w-4xl">
        <h2 className="text-4xl font-bold text-[#1a9b8e] text-center mb-12">Disease Case Forecasting</h2>
        <div className="bg-white rounded-3xl shadow-2xl p-10 border-2 border-[#1a9b8e]">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-end">
            <div className="md:col-span-2">
              <label className="block text-[#1a9b8e] text-lg font-semibold mb-3">Disease Name</label>
              <select value={selectedDisease} onChange={(e) => setSelectedDisease(e.target.value)}
                className="w-full px-6 py-4 border-2 border-[#1a9b8e] rounded-full text-[#1a9b8e] text-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1a9b8e] appearance-none cursor-pointer"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%231a9b8e'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 1.5rem center", backgroundSize: "1.5rem" }}>
                <option value="" disabled>Select a disease</option>
                {diseases.map((item, index) => (<option key={index} value={item}>{item}</option>))}
              </select>
            </div>
            <button onClick={handleGenerateForecast} disabled={!selectedDisease || isLoading}
              className="w-full bg-[#1a9b8e] text-white py-4 rounded-full font-bold text-lg hover:bg-[#0d7a70] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 disabled:bg-gray-400">
              {isLoading ? 'Generating...' : 'Generate Forecast'}
            </button>
          </div>
          <div className="mt-8 min-h-[400px] p-4 bg-gradient-to-r from-[#1a9b8e]/5 to-[#0d7a70]/5 rounded-3xl">
            {isLoading ? (<div className="flex items-center justify-center h-full text-gray-500">Generating forecast...</div>)
             : error ? (<div className="flex items-center justify-center h-full text-red-500 font-semibold">{error}</div>)
             : chartData ? (<Line options={chartOptions} data={chartData} />)
             : (<div className="flex items-center justify-center h-full text-gray-500"><p>Select a disease and click "Generate Forecast".</p></div>)}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Forecasting;