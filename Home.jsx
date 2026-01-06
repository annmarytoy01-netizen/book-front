import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import { FaHeart } from "react-icons/fa";

export default function Home() {
  const [books, setBooks] = useState([]);
  const nav = useNavigate();
  const userId = localStorage.getItem("userId");

  const load = async () => {
    const res = await API.get("/books");
    setBooks(res.data.reverse().slice(0, 8));
  };

  useEffect(() => { load(); }, []);

  const like = async (id) => {
    await API.post(`/users/like/${id}`);
    load();
  };

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-black text-white">
      <Sidebar />

      <div className="flex-1 p-12">

        {/* HERO */}
        <div className="mb-12 bg-gradient-to-r from-indigo-600 to-purple-600 p-10 rounded-3xl shadow-2xl flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-extrabold mb-2">Discover New Worlds 📚</h1>
            <p className="text-white/80">Latest additions to Nova Library</p>
          </div>
          <button onClick={() => nav("/books")}
            className="bg-black/30 hover:bg-black/50 px-6 py-3 rounded-full">
            Browse All Books →
          </button>
        </div>

        {/* LATEST BOOKS */}
        <h2 className="text-2xl font-semibold mb-6">Latest Books</h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
          {books.map(b => {
            const liked = b.likes?.includes(userId);
            return (
              <div key={b._id}
                className="bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl overflow-hidden shadow-xl hover:scale-[1.03] transition">

                <img src={b.image}
                  onClick={() => nav(`/book/${b._id}`)}
                  className="h-52 w-full object-cover cursor-pointer"/>

                <div className="p-5">
                  <h3 className="font-bold text-lg">{b.title}</h3>
                  <p className="text-sm text-gray-300">{b.author}</p>

                  <div className="flex justify-between items-center mt-4">
                    <button onClick={() => nav(`/book/${b._id}`)}
                      className="px-4 py-1 rounded-full bg-white/10 hover:bg-white/20">
                      View
                    </button>

                    <FaHeart onClick={() => like(b._id)}
                      className={`cursor-pointer text-xl ${liked ? "text-red-500" : "text-white/30"} hover:scale-125 transition`} />
                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </div>
  );
}
