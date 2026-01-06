import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import API from "../api/axios";

export default function AdminRentals() {
  const [rentals, setRentals] = useState([]);

  const load = async () => {
    const res = await API.get("/rentals");
    setRentals(res.data);
  };

  useEffect(() => { load(); }, []);

  const remove = async (id) => {
    if (!window.confirm("Remove rental?")) return;
    await API.delete(`/rentals/${id}`);
    load();
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
      <Sidebar />

      <div className="flex-1 p-12">
        <h1 className="text-3xl font-bold mb-8">Rental Management</h1>

        <div className="bg-white/10 rounded-3xl overflow-hidden border border-white/20">
          <div className="grid grid-cols-4 p-4 font-bold text-sm text-gray-300">
            <span>User</span>
            <span>Book</span>
            <span>Due Date</span>
            <span>Action</span>
          </div>

          {rentals.map(r => (
            <div key={r._id} className="grid grid-cols-4 p-4 border-t border-white/10">
              <span>{r.userId?.name}</span>
              <span>{r.bookId?.title}</span>
              <span>{new Date(r.dueDate).toDateString()}</span>
              <button
                onClick={() => remove(r._id)}
                className="bg-red-500/40 hover:bg-red-500/70 px-4 py-1 rounded-full">
                Remove
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
