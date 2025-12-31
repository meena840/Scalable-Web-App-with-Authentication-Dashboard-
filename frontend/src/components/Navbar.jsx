import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = () => {
  const { user, logout } = useAuth();
  const location = useLocation();

  return (
    <header className="bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="text-xl font-semibold text-indigo-700">
          PulseBoard
        </Link>
        <nav className="flex items-center gap-4 text-sm text-slate-700">
          <Link
            to="/dashboard"
            className={`px-3 py-2 rounded-lg ${
              location.pathname === "/dashboard"
                ? "bg-indigo-50 text-indigo-700"
                : "hover:bg-slate-100"
            }`}
          >
            Dashboard
          </Link>
          <div className="hidden sm:block text-slate-500">|</div>
          <span className="text-slate-600">{user?.name}</span>
          <button
            onClick={logout}
            className="btn-primary bg-slate-900 hover:bg-slate-800 px-3 py-2"
          >
            Logout
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;
