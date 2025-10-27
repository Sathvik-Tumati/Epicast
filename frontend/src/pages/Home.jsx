import React from "react";

const Home = () => {
  return (
    <div className="h-full w-full bg-gray-50 p-8 flex flex-col">
      {/* Hero Section */}
      <div className="bg-gradient-to-br from-[#1a9b8e] to-[#0d7a70] rounded-3xl p-12 mb-8 shadow-2xl relative overflow-hidden">
        <div className="absolute top-4 right-6 text-white text-4xl opacity-20">+</div>
        <div className="absolute bottom-4 right-12 text-white text-3xl opacity-20">+</div>
        <div className="absolute top-8 right-16 w-16 h-16 bg-white/10 rounded-full"></div>
        <div className="absolute bottom-8 right-24 w-10 h-10 bg-white/10 rounded-full"></div>

        <div className="relative z-10">
          <h2 className="text-5xl font-bold text-white mb-4">
            Predict. Prevent. Protect.
          </h2>
          <p className="text-white/90 text-xl max-w-3xl">
            EpiCast helps forecast disease outbreaks and identify high-risk areas before they spread.
          </p>
        </div>
      </div>

      {/* About Us Title */}
      <div className="text-center mb-8">
        <h3 className="text-3xl font-bold text-[#1a9b8e]">About Us</h3>
      </div>

      {/* Feature Cards - FILLS REMAINING SPACE */}
      <div className="flex-1 grid grid-cols-3 gap-8">
        {/* Real-time Alerts */}
        <div className="bg-white rounded-3xl shadow-xl border-2 border-[#1a9b8e] hover:shadow-2xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center p-10">
          <div className="w-24 h-24 bg-[#ffe5e5] rounded-3xl flex items-center justify-center shadow-lg mb-6">
            <svg className="w-14 h-14 text-[#ff6b6b]" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.89 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z" />
            </svg>
          </div>
          <h4 className="font-bold text-2xl text-center text-gray-800 mb-4">
            Real-time Alerts
          </h4>
          <p className="text-lg text-gray-600 text-center">
            Get notified about potential outbreaks.
          </p>
        </div>

        {/* Forecasting */}
        <div className="bg-white rounded-3xl shadow-xl border-2 border-[#1a9b8e] hover:shadow-2xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center p-10">
          <div className="w-24 h-24 bg-[#fff5e5] rounded-3xl flex items-center justify-center shadow-lg mb-6">
            <svg className="w-14 h-14 text-[#ffa726]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h4 className="font-bold text-2xl text-center text-gray-800 mb-4">
            Forecasting
          </h4>
          <p className="text-lg text-gray-600 text-center">
            Predict future disease trends.
          </p>
        </div>

        {/* Hotspot Maps */}
        <div className="bg-white rounded-3xl shadow-xl border-2 border-[#1a9b8e] hover:shadow-2xl transition-all duration-300 hover:scale-105 flex flex-col items-center justify-center p-10">
          <div className="w-24 h-24 bg-[#e5f5ff] rounded-3xl flex items-center justify-center shadow-lg mb-6">
            <svg className="w-14 h-14 text-[#42a5f5]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <h4 className="font-bold text-2xl text-center text-gray-800 mb-4">
            Hotspot Maps
          </h4>
          <p className="text-lg text-gray-600 text-center">
            Identify red zones instantly.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
