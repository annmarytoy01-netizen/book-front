import { Link, useLocation, useNavigate } from "react-router-dom";
import { FaHome, FaBook, FaUser, FaSignOutAlt, FaChartBar } from "react-icons/fa";

export default function Sidebar() {
  const nav = useNavigate();
  const { pathname } = useLocation();
  const isAdmin = localStorage.getItem("isAdmin");

  const Item = ({ to, icon, label }) => (
    <Link to={to}
      className={`flex items-center gap-3 px-4 py-3 rounded-xl transition
      ${pathname === to
        ? "bg-indigo-500/30 text-white shadow-lg"
        : "text-indigo-200 hover:bg-indigo-400/20 hover:text-white"}`}>
      {icon}
      <span className="font-medium">{label}</span>
    </Link>
  );

  return (
    <div className="w-64 min-h-screen bg-gradient-to-b from-[#0f172a] to-[#020617]
    text-white p-5 flex flex-col backdrop-blur-xl border-r border-white/10">

      {/* Brand */}
      <div className="mb-10 text-center">
        <div className="text-4xl mb-2">📖</div>
        <h1 className="text-xl font-bold tracking-wide text-indigo-300">
          Nova Library
        </h1>
        <p className="text-xs text-indigo-400">Premium Digital Library</p>
      </div>

      {/* USER LINKS */}
      {!isAdmin && <>
        <Item to="/home" icon={<FaHome />} label="Home" />
        <Item to="/books" icon={<FaBook />} label="Browse Books" />
        <Item to="/profile" icon={<FaUser />} label="My Profile" />
      </>}

      {/* ADMIN LINKS */}
      {isAdmin && <>
        <Item to="/admin" icon={<FaChartBar />} label="Dashboard" />
      </>}

      <button
        onClick={() => {
          localStorage.clear();
          nav("/");
        }}
        className="mt-auto flex items-center gap-3 px-4 py-3 rounded-xl
        bg-red-500/20 hover:bg-red-500/40 transition text-red-300 hover:text-white">
        <FaSignOutAlt />
        Logout
      </button>
    </div>
  );
}
