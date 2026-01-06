import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import logo from "../assets/nova-logo.png";   // <-- Put your logo here

export default function Login(){
  const [email,setEmail]=useState("");
  const [password,setPassword]=useState("");
  const nav = useNavigate();

  const handleLogin = async ()=>{
    try{
      const res = await API.post("/auth/login",{email,password});
      localStorage.setItem("token",res.data.token);
      if(res.data.user) localStorage.setItem("userId",res.data.user._id);

      if(res.data.isAdmin){
        localStorage.setItem("isAdmin","true");
        nav("/admin");
      } else {
        localStorage.removeItem("isAdmin");
        nav("/home");
      }
    }catch{ alert("Invalid Login"); }
  };

  return(
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-900 to-black relative overflow-hidden">

      {/* glow blobs */}
      <div className="absolute w-96 h-96 bg-purple-600/40 blur-3xl rounded-full top-[-100px] left-[-100px]"></div>
      <div className="absolute w-96 h-96 bg-indigo-600/40 blur-3xl rounded-full bottom-[-100px] right-[-100px]"></div>

      <div className="relative backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-2xl p-10 w-[420px] space-y-6 text-white">

        <div className="flex flex-col items-center">
          <img src={logo} className="w-20 mb-3 drop-shadow-xl"/>
          <h1 className="text-3xl font-bold tracking-wide">Nova Library</h1>
          <p className="text-sm text-white/70">Sign in to your account</p>
        </div>

        <input
          placeholder="Email"
          className="w-full bg-transparent border border-white/30 p-3 rounded-xl outline-none focus:border-indigo-400 transition"
          onChange={e=>setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full bg-transparent border border-white/30 p-3 rounded-xl outline-none focus:border-indigo-400 transition"
          onChange={e=>setPassword(e.target.value)}
        />

        <button
          onClick={handleLogin}
          className="w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-500 hover:scale-[1.02] transition-all shadow-lg font-semibold"
        >
          Login
        </button>

        <p className="text-center text-sm text-white/70">
          Don’t have an account?{" "}
          <Link to="/register" className="text-indigo-400 hover:underline font-semibold">
            Create account
          </Link>
        </p>
      </div>
    </div>
  );
}