import { useEffect, useState } from "react";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import { useNavigate } from "react-router-dom";

export default function ManageUsers() {
  const [users, setUsers] = useState([]);
  const nav = useNavigate();

  const load = async () => {
    const res = await API.get("/auth/users");
    setUsers(res.data);
  };

  useEffect(() => { load(); }, []);

  const block = async (id) => { await API.put(`/auth/block/${id}`); load(); };
  const unblock = async (id) => { await API.put(`/auth/unblock/${id}`); load(); };
  const del = async (id) => { await API.delete(`/auth/user/${id}`); load(); };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
      <Sidebar />

      <div className="flex-1 p-12">
        <button onClick={() => nav("/admin")}
          className="mb-6 px-5 py-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition">
          ← Back to Dashboard
        </button>

        <h2 className="text-3xl font-bold mb-8">User Management</h2>

        <div className="bg-white/10 backdrop-blur-xl rounded-3xl border border-white/20 overflow-hidden shadow-2xl">

          <div className="grid grid-cols-4 gap-4 px-8 py-4 text-sm text-gray-300 uppercase">
            <span>Name</span>
            <span>Email</span>
            <span>Status</span>
            <span>Actions</span>
          </div>

          {users.map(u => (
            <div key={u._id}
              className="grid grid-cols-4 gap-4 px-8 py-4 items-center border-t border-white/10 hover:bg-white/5 transition">

              <span className="font-semibold">{u.name}</span>
              <span className="text-gray-300">{u.email}</span>

              <span className={`px-3 py-1 w-max rounded-full text-xs
                ${u.blocked ? "bg-red-500/20 text-red-300" : "bg-green-500/20 text-green-300"}`}>
                {u.blocked ? "Blocked" : "Active"}
              </span>

              <div className="flex gap-2">
                {u.blocked ? (
                  <button onClick={() => unblock(u._id)}
                    className="px-4 py-1 rounded-full bg-green-500/30 hover:bg-green-500/50 transition">
                    Unblock
                  </button>
                ) : (
                  <button onClick={() => block(u._id)}
                    className="px-4 py-1 rounded-full bg-yellow-500/30 hover:bg-yellow-500/50 transition">
                    Block
                  </button>
                )}
                <button onClick={() => del(u._id)}
                  className="px-4 py-1 rounded-full bg-red-500/30 hover:bg-red-500/50 transition">
                  Delete
                </button>
              </div>

            </div>
          ))}

        </div>
      </div>
    </div>
  );
}
