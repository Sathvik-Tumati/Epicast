import { NavLink, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/login");
  };

  const links = [
    { to: "/", label: "Home" },
    { to: "/dashboard", label: "Dashboard" },
    { to: "/report", label: "Report" },
    { to: "/forecasting", label: "Forecasting" },
    { to: "/alerts", label: "Alerts" },
  ];

  return (
    <div className="bg-gradient-to-b from-[#1a9b8e] to-[#0d7a70] w-64 min-h-screen p-8 flex flex-col justify-between shadow-2xl">
      {/* Logo Section */}
      <div>
        <div className="mb-12 text-center">
          <div className="w-20 h-20 mx-auto mb-4 bg-white rounded-3xl flex items-center justify-center shadow-xl">
            <svg
              className="w-12 h-12 text-[#1a9b8e]"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
              />
            </svg>
          </div>
          <h2 className="text-3xl font-bold tracking-tight text-white">EpiCast</h2>
        </div>

        {/* Navigation Links */}
        <nav className="space-y-2">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              style={({ isActive }) => ({
                backgroundColor: isActive ? '#ffffff' : 'transparent',
                color: isActive ? '#1a9b8e' : '#ffffff',
              })}
              className="block px-6 py-4 rounded-2xl font-semibold text-lg transition-all duration-300 hover:bg-white hover:text-[#1a9b8e] hover:shadow-lg"
            >
              {link.label}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Logout Button */}
      <button
        onClick={handleLogout}
        className="bg-white text-[#1a9b8e] py-4 px-6 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
      >
        Logout
      </button>
    </div>
  );
};

export default Sidebar;
