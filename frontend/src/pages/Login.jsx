import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate, Link } from "react-router-dom";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/dashboard");
    } catch {
      setError("Invalid email or password");
    }
  };

  return (
    <div className="flex h-screen w-screen overflow-hidden">
      {/* Left Panel - Brand Section */}
      <div className="hidden lg:flex lg:w-1/2 bg-gradient-to-br from-[#1a9b8e] to-[#0d7a70] items-center justify-center relative">
        <div className="text-center z-10 px-8">
          <div className="w-32 h-32 mx-auto mb-6 bg-white rounded-3xl flex items-center justify-center shadow-2xl">
            <svg
              className="w-16 h-16 text-[#1a9b8e]"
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
          <h1 className="text-5xl font-bold text-white mb-4 tracking-tight">
            EpiCast
          </h1>
          <p className="text-teal-50 text-lg max-w-md mx-auto">
            Advanced epidemiological forecasting and disease tracking platform
          </p>
        </div>
      </div>

      {/* Right Panel - Login Form */}
      <div className="flex-1 flex items-center justify-center bg-gray-50 px-6">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="lg:hidden text-center mb-8">
            <h1 className="text-3xl font-bold text-[#1a9b8e] mb-2">EpiCast</h1>
          </div>

          <div className="bg-white rounded-3xl shadow-2xl p-8 md:p-10">
            <h2 className="text-3xl font-bold text-[#1a9b8e] mb-2">Login</h2>
            <p className="text-gray-600 mb-8">Welcome back to EpiCast</p>

            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 px-4 py-3 rounded-2xl mb-6 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleLogin} className="space-y-5">
              <div>
                <input
                  type="email"
                  placeholder="username"
                  className="w-full px-6 py-4 border-2 border-[#1a9b8e] rounded-full focus:outline-none focus:ring-2 focus:ring-[#1a9b8e] focus:border-transparent transition-all text-[#1a9b8e] placeholder-[#1a9b8e]/50"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>

              <div>
                <input
                  type="password"
                  placeholder="password"
                  className="w-full px-6 py-4 border-2 border-[#1a9b8e] rounded-full focus:outline-none focus:ring-2 focus:ring-[#1a9b8e] focus:border-transparent transition-all text-[#1a9b8e] placeholder-[#1a9b8e]/50"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#1a9b8e] text-white py-4 rounded-full font-semibold text-lg hover:bg-[#0d7a70] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5"
              >
                Login
              </button>
            </form>

            <p className="text-center text-gray-600 mt-8 text-sm">
              Don't have an account?{" "}
              <Link
                to="/signup"
                className="text-[#1a9b8e] font-semibold hover:underline"
              >
                Sign up
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
