import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";
import { FaHeart, FaSearch, FaFilter } from "react-icons/fa";

export default function Books(){
  const nav = useNavigate();

  const [books,setBooks] = useState([]);
  const [search,setSearch] = useState("");
  const [filter,setFilter] = useState("all");
  const [myRentals,setMyRentals] = useState([]);

  const load = async()=>{
    const res = await API.get("/books");
    let data = res.data;

    const prof = await API.get("/users/profile");
    setMyRentals(prof.data.rentals.map(r=>r.bookId._id));

    if(filter==="fiction") data = data.filter(b=>b.category==="Fiction");
    if(filter==="nonfiction") data = data.filter(b=>b.category==="Non-Fiction");
    if(search) data = data.filter(b=>b.title.toLowerCase().includes(search.toLowerCase()));

    setBooks(data);
  };

  useEffect(()=>{ load(); },[search,filter]);

  const toggleLike = async(id)=>{
    await API.post(`/users/like/${id}`);
    load();
  };

  const toggleRent = async(id)=>{
    await API.post(`/users/rent/${id}`);
    load();
  };

  return(
    <div className="flex min-h-screen bg-gradient-to-br from-black via-indigo-950 to-purple-950 text-white">
      <Sidebar/>

      <div className="flex-1 p-10">

        {/* 🌟 PREMIUM FILTER BAR */}
        <div className="flex flex-wrap items-center gap-4 mb-10 bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl p-4 shadow-2xl">

          <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
            <FaSearch className="text-purple-300"/>
            <input
              placeholder="Search books..."
              onChange={e=>setSearch(e.target.value)}
              className="bg-transparent outline-none text-white placeholder-purple-300 w-60"/>
          </div>

          <div className="flex items-center gap-2 bg-black/30 px-4 py-2 rounded-full">
            <FaFilter className="text-indigo-300"/>
            <select
              onChange={e=>setFilter(e.target.value)}
              className="bg-transparent outline-none text-white"
            >
              <option value="all" className="text-black">All Books</option>
              <option value="fiction" className="text-black">Fiction</option>
              <option value="nonfiction" className="text-black">Non-Fiction</option>
            </select>
          </div>

        </div>

        {/* BOOK GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {books.map(b=>{
            const rented = myRentals.includes(b._id);

            return(
              <div key={b._id}
                onClick={()=>nav(`/book/${b._id}`)}
                className="group cursor-pointer relative rounded-2xl overflow-hidden bg-white/10 backdrop-blur-xl shadow-xl hover:scale-105 transition">

                <img src={b.image} className="h-64 w-full object-cover"/>

                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition"/>

                <div className="absolute bottom-0 p-4 space-y-1 w-full">

                  <h3 className="font-bold">{b.title}</h3>
                  <p className="text-sm text-purple-300">{b.category}</p>
                  <p className="text-xs text-white/70">Stock: {b.stock}</p>

                  <div className="flex justify-between items-center mt-3">

                    <button
                      onClick={(e)=>{e.stopPropagation(); toggleRent(b._id);}}
                      disabled={!rented && b.stock===0}
                      className={`px-4 py-1 rounded-full text-sm font-semibold ${
                        rented ? "bg-red-600" : "bg-indigo-600"
                      }`}>
                      {rented ? "Return" : "Rent"}
                    </button>

                    <FaHeart
                      onClick={(e)=>{e.stopPropagation(); toggleLike(b._id);}}
                      className={`cursor-pointer text-xl ${
                        b.likes?.length ? "text-red-500":"text-white/50"
                      }`}
                    />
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
