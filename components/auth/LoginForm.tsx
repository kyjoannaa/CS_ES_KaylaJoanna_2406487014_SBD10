"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function LoginForm() {
  const router = useRouter();
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const savedUserString = localStorage.getItem("user_netlab");

    if (savedUserString) {
      const savedUser = JSON.parse(savedUserString);
      
      if (formData.email === savedUser.email && formData.password === savedUser.password) {
        alert("Login berhasil! Mengalihkan ke halaman barang...");
        router.push("/items");
      } else {
        setErrorMsg("Oops! Email atau Password salah.");
      }
    } else {
      alert("Simulasi: Login darurat berhasil (karena belum ada akun terdaftar).");
      router.push("/items");
    }
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md p-8 bg-white rounded-xl shadow-2xl border-t-4 border-black text-black">
      <div>
        <h2 className="text-3xl font-extrabold text-center text-black">Welcome Back</h2>
        <p className="text-center text-gray-500 mt-1">Silakan masuk ke akun Anda</p>
      </div>
      
      {}
      {errorMsg && (
        <div className="bg-red-100 text-red-600 p-3 rounded-lg text-sm font-bold text-center mt-2">
          {errorMsg}
        </div>
      )}
      
      <div className="flex flex-col gap-1 mt-2">
        <label className="text-sm font-bold text-gray-800">Email</label>
        <input 
          type="email" 
          placeholder="contoh@email.com" 
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required 
        />
      </div>

      <div className="flex flex-col gap-1 mb-4">
        <label className="text-sm font-bold text-gray-800">Password</label>
        <input 
          type="password" 
          placeholder="••••••••" 
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          required 
        />
      </div>

      <button type="submit" className="bg-black text-white p-3 rounded-lg hover:bg-gray-800 font-extrabold transition shadow-lg">
        LOGIN
      </button>
    </form>
  );
}