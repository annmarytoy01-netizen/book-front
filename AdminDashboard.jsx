import Sidebar from "../components/Sidebar";
import { Link } from "react-router-dom";

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
      <Sidebar />

      <div className="flex-1 p-12">
        <h1 className="text-4xl font-bold mb-10">Admin Control Panel</h1>

        <div className="grid md:grid-cols-3 gap-10 max-w-6xl">

          {/* USERS */}
          <Link to="/admin/users" className="group rounded-3xl p-10 bg-white/10 backdrop-blur-xl border hover:border-purple-400 transition shadow-2xl hover:scale-[1.02]">
            <div className="text-6xl mb-6">👥</div>
            <h2 className="text-2xl font-bold mb-2">User Management</h2>
            <p className="text-gray-300">Block, unblock and control users</p>
          </Link>

          {/* BOOKS */}
          <Link to="/admin/books" className="group rounded-3xl p-10 bg-white/10 backdrop-blur-xl border hover:border-indigo-400 transition shadow-2xl hover:scale-[1.02]">
            <div className="text-6xl mb-6">📚</div>
            <h2 className="text-2xl font-bold mb-2">Book Management</h2>
            <p className="text-gray-300">Add, edit and delete books</p>
          </Link>

          {/* RENTALS */}
          <Link to="/admin/rentals" className="group rounded-3xl p-10 bg-white/10 backdrop-blur-xl border hover:border-yellow-400 transition shadow-2xl hover:scale-[1.02]">
            <div className="text-6xl mb-6">📦</div>
            <h2 className="text-2xl font-bold mb-2">Rental Management</h2>
            <p className="text-gray-300">View & control all rentals</p>
          </Link>

        </div>
      </div>
    </div>
  );
}
