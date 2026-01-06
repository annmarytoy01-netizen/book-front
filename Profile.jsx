import { useEffect, useState } from "react";
import API from "../api/axios";
import Sidebar from "../components/Sidebar";

export default function Profile(){
 const [data,setData]=useState({user:{},rentals:[]});
 const [edit,setEdit]=useState(false);
 const [form,setForm]=useState({});

 const load=()=>API.get("/users/profile").then(res=>{
   setData(res.data);
   setForm(res.data.user);
 });

 useEffect(()=>{ load(); },[]);

 const save=async()=>{
   await API.put("/users/profile",form);
   setEdit(false);
   load();
 };

 return(
  <div className="flex min-h-screen bg-gradient-to-br from-black via-indigo-950 to-purple-950 text-white">
   <Sidebar/>

   <div className="flex-1 p-10 grid md:grid-cols-3 gap-8">

    {/* Profile Card */}
    <div className="md:col-span-1 bg-white/10 backdrop-blur-xl rounded-2xl p-6 shadow-xl space-y-3">
      <h2 className="text-xl font-bold">👤 My Profile</h2>

      {!edit?<>
        <p><b>Name:</b> {data.user.name}</p>
        <p><b>Email:</b> {data.user.email}</p>
        <p><b>Phone:</b> {data.user.phone}</p>
        <p><b>Place:</b> {data.user.place}</p>
        <p><b>Education:</b> {data.user.education}</p>

        <button onClick={()=>setEdit(true)}
          className="mt-3 bg-indigo-600 hover:bg-indigo-700 px-4 py-1 rounded-full">
          Edit Profile
        </button>
      </>:<>
        {["name","email","phone","place","education"].map(f=>(
          <input key={f}
            value={form[f]||""}
            onChange={e=>setForm({...form,[f]:e.target.value})}
            className="w-full bg-white/10 border border-white/20 rounded p-2 text-white outline-none"/>
        ))}

        <button onClick={save}
          className="bg-green-600 hover:bg-green-700 px-4 py-1 rounded-full mt-2">
          Save Changes
        </button>
      </>}
    </div>

    {/* Rentals */}
    <div className="md:col-span-2">
      <h3 className="text-xl font-bold mb-4">📚 My Rentals</h3>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {data.rentals.map(r=>(
          <div key={r._id}
            className="bg-white/10 backdrop-blur-xl rounded-xl p-4 shadow hover:scale-105 transition">
            <p className="font-bold">{r.bookId.title}</p>
            <p className="text-sm text-purple-300">
              Due: {new Date(r.dueDate).toDateString()}
            </p>
          </div>
        ))}
      </div>
    </div>

   </div>
  </div>
 );
}
