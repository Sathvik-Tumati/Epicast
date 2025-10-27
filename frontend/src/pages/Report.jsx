import React, { useState, useEffect } from 'react';

const API_BASE_URL = "http://127.0.0.1:8000";

function Report() {
  const [areas, setAreas] = useState([]);
  const [selectedArea, setSelectedArea] = useState('');
  const [diseaseName, setDiseaseName] = useState('COVID-19');
  const [caseCount, setCaseCount] = useState(5);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const fetchAreas = async () => {
      try {
        const response = await fetch(`${API_BASE_URL}/dashboard/areas`);
        const data = await response.json();
        const areaList = Object.entries(data).map(([id, details]) => ({ id, ...details }));
        setAreas(areaList);
        if (areaList.length > 0) { setSelectedArea(areaList[0].id); }
      } catch (error) { console.error("Failed to fetch areas for dropdown:", error); }
    };
    fetchAreas();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedArea || !diseaseName || !caseCount) { alert("Please fill out all fields."); return; }
    setIsSubmitting(true);
    const reportData = { area_id: selectedArea, disease_name: diseaseName, case_count: parseInt(caseCount, 10) };

    try {
      const response = await fetch(`${API_BASE_URL}/report_case`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(reportData),
      });
      if (!response.ok) { throw new Error(`Server responded with status: ${response.status}`); }
      alert('Case report submitted successfully! Navigate to Dashboard and click "Refresh" to see changes.');
      setDiseaseName('COVID-19'); setCaseCount(5); // Reset form partially
    } catch (error) {
      console.error("Failed to submit report:", error);
      alert('An error occurred. Please ensure the backend server is running.');
    } finally { setIsSubmitting(false); }
  };

  return (
    <div className="h-full w-full bg-gray-50 p-8 flex flex-col">
      <h2 className="text-4xl font-bold text-[#1a9b8e] text-center mb-8">Report Communicable Diseases Case</h2>
      <div className="max-w-xl mx-auto w-full bg-white rounded-3xl shadow-xl p-8 border-2 border-[#1a9b8e]">
        <h3 className="text-2xl font-bold text-[#1a9b8e] mb-6 text-center">Add New Report</h3>
        <form onSubmit={handleSubmit}>
          <div className="space-y-5">
            {/* Location Dropdown */}
            <div>
              <label htmlFor="area-select" className="block text-[#1a9b8e] text-lg font-semibold mb-3">Select Clinic / Hospital</label>
              <select id="area-select" value={selectedArea} onChange={(e) => setSelectedArea(e.target.value)} required
                className="w-full px-6 py-4 border-2 border-[#1a9b8e] rounded-full text-[#1a9b8e] text-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1a9b8e] appearance-none cursor-pointer"
                style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%231a9b8e'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundRepeat: "no-repeat", backgroundPosition: "right 1.5rem center", backgroundSize: "1.5rem" }}>
                <option value="" disabled>Select a location</option>
                {areas.map((area) => (<option key={area.id} value={area.id}>{area.area_name} ({area.state})</option>))}
              </select>
            </div>
            {/* Disease Input */}
            <div>
              <label htmlFor="disease-name" className="block text-[#1a9b8e] text-lg font-semibold mb-3">Disease Name</label>
              <input id="disease-name" type="text" placeholder="e.g., COVID-19, Influenza" value={diseaseName} onChange={(e) => setDiseaseName(e.target.value)} required
                className="w-full px-6 py-4 border-2 border-[#1a9b8e] rounded-full text-[#1a9b8e] text-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1a9b8e] placeholder-[#1a9b8e]/50"/>
            </div>
            {/* Case Count Input */}
            <div>
              <label htmlFor="case-count" className="block text-[#1a9b8e] text-lg font-semibold mb-3">No. of Cases</label>
              <input id="case-count" type="number" placeholder="Enter number of cases" value={caseCount} onChange={(e) => setCaseCount(e.target.value)} required min="1"
                className="w-full px-6 py-4 border-2 border-[#1a9b8e] rounded-full text-[#1a9b8e] text-lg bg-white focus:outline-none focus:ring-2 focus:ring-[#1a9b8e] placeholder-[#1a9b8e]/50"/>
            </div>
          </div>
          <button type="submit" disabled={isSubmitting}
            className="w-full bg-[#1a9b8e] text-white py-5 rounded-full font-bold text-xl hover:bg-[#0d7a70] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105 mt-8 disabled:bg-gray-400">
            {isSubmitting ? 'Submitting...' : 'Submit Report'}
          </button>
        </form>
      </div>
    </div>
  );
}
export default Report;