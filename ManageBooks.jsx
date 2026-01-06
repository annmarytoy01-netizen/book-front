import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function ManageBooks() {
  const nav = useNavigate();

  const empty = { title:"", author:"", image:"", stock:1, description:"", genre:"", category:"", isbn:"" };
  const [books, setBooks] = useState([]);
  const [form, setForm] = useState(empty);
  const [edit, setEdit] = useState(null);

  const load = async () => setBooks((await API.get("/books")).data);
  useEffect(() => { load(); }, []);

  const save = async () => { await API.post("/books", form); setForm(empty); load(); };
  const update = async () => { await API.put(`/books/${edit._id}`, edit); setEdit(null); load(); };
  const del = async (id) => { await API.delete(`/books/${id}`); load(); };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
      <Sidebar/>

      <div className="flex-1 p-12">

        <button onClick={() => nav("/admin")}
          className="mb-6 px-5 py-2 rounded-full bg-white/10 backdrop-blur hover:bg-white/20 transition">
          ← Back to Dashboard
        </button>

        <h1 className="text-3xl font-bold mb-8">Book Management</h1>

        {/* ADD BOOK */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-8 shadow-2xl mb-12">
          <h2 className="text-xl font-semibold mb-6">Add New Book</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {Object.keys(empty).map(k => (
              <input key={k} placeholder={k}
                value={form[k]}
                onChange={e => setForm({ ...form, [k]: e.target.value })}
                className="bg-white/5 border border-white/20 rounded-xl px-4 py-2 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500"/>
            ))}
          </div>

          <button onClick={save}
            className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-[1.02] transition">
            Add Book
          </button>
        </div>

        {/* BOOK TABLE */}
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-2xl">
          <div className="grid grid-cols-4 px-8 py-4 text-sm text-gray-300 uppercase">
            <span>Title</span><span>Stock</span><span>Category</span><span>Actions</span>
          </div>

          {books.map(b => (
            <div key={b._id}
              className="grid grid-cols-4 px-8 py-4 border-t border-white/10 hover:bg-white/5 transition">
              <span>{b.title}</span>
              <span>{b.stock}</span>
              <span>{b.category}</span>
              <div className="flex gap-2">
                <button onClick={() => setEdit(b)}
                  className="px-4 py-1 rounded-full bg-blue-500/30 hover:bg-blue-500/50">Edit</button>
                <button onClick={() => del(b._id)}
                  className="px-4 py-1 rounded-full bg-red-500/30 hover:bg-red-500/50">Delete</button>
              </div>
            </div>
          ))}
        </div>

        {/* EDIT MODAL */}
        {edit &&
          <div className="fixed inset-0 bg-black/70 backdrop-blur flex items-center justify-center z-50">
            <div className="bg-gradient-to-br from-purple-900 to-black p-8 rounded-3xl border border-white/20 w-[700px] max-h-[90vh] overflow-y-auto">
              <h2 className="text-xl mb-4">Edit Book</h2>

              <div className="grid grid-cols-2 gap-3">
                {Object.keys(empty).map(k => (
                  <input key={k} value={edit[k]}
                    onChange={e => setEdit({ ...edit, [k]: e.target.value })}
                    className="bg-white/10 border border-white/20 rounded-xl px-3 py-2"/>
                ))}
              </div>

              <div className="flex justify-end gap-3 mt-6">
                <button onClick={() => setEdit(null)} className="px-5 py-2 bg-white/10 rounded-full">Cancel</button>
                <button onClick={update}
                  className="px-6 py-2 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600">
                  Save Changes
                </button>
              </div>
            </div>
          </div>
        }

      </div>
    </div>
  );
}
