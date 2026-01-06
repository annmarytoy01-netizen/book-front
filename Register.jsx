import API from "../api/axios";
import { useState, memo } from "react";
import { useNavigate, Link } from "react-router-dom";

/* 🚀 FIXED FIELD */
const Field = memo(({ label, name, type="text", value, onChange }) => (
  <div>
    <label className="block mb-1 text-sm text-purple-300">{label}</label>
    <input
      type={type}
      name={name}
      value={value}
      onChange={onChange}
      className="w-full px-4 py-3 rounded-xl bg-white/10 border border-white/20 text-white outline-none focus:ring-2 focus:ring-purple-500"
      required
    />
  </div>
));

export default function Register() {
  const nav = useNavigate();

  const [form, setForm] = useState({
    name:"",
    place:"",
    age:"",
    education:"",
    phone:"",
    email:"",
    password:"",
    accepted:false
  });

  const change = (e) => {
    const { name, value, type, checked } = e.target;
    setForm(prev => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  };

  const register = async () => {
    if (!form.accepted) return alert("Please accept Terms & Conditions");
    await API.post("/auth/register", form);
    nav("/");
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-900 via-indigo-900 to-black">
      <div className="w-[460px] p-10 rounded-3xl bg-white/10 backdrop-blur-xl border border-white/20 shadow-2xl text-white">

        <h1 className="text-3xl font-bold text-center mb-2">Create Your Account ✨</h1>
        <p className="text-center text-sm text-gray-300 mb-6">
          Join Nova Library & explore unlimited knowledge
        </p>

        <div className="space-y-4">
          <Field label="Full Name" name="name" value={form.name} onChange={change}/>
          <Field label="Place" name="place" value={form.place} onChange={change}/>
          <Field label="Age" name="age" type="number" value={form.age} onChange={change}/>
          <Field label="Education" name="education" value={form.education} onChange={change}/>
          <Field label="Phone Number" name="phone" value={form.phone} onChange={change}/>
          <Field label="Email Address" name="email" value={form.email} onChange={change}/>
          <Field label="Password" name="password" type="password" value={form.password} onChange={change}/>

          {/* TERMS */}
          <label className="flex items-start gap-3 text-sm text-gray-300 mt-3">
            <input type="checkbox" name="accepted" checked={form.accepted} onChange={change} className="mt-1"/>
            <span>
              I accept the Terms & Conditions  
              <br/>
              <span className="text-xs text-red-300">
                (If book is not returned or damaged, fine will be charged)
              </span>
            </span>
          </label>
        </div>

        <button onClick={register}
          className="mt-6 w-full py-3 rounded-xl bg-gradient-to-r from-indigo-500 to-purple-600 hover:scale-[1.02] transition text-white font-semibold shadow-lg">
          Register Now
        </button>

        <p className="text-center text-sm mt-4 text-gray-300">
          Already have an account?
          <Link to="/" className="ml-1 text-purple-300 hover:text-purple-200 font-semibold">Login</Link>
        </p>
      </div>
    </div>
  );
}
