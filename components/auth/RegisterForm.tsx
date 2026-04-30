"use client";

import { useState } from "react";
import Link from "next/link";

export default function RegisterForm() {
  const [formData, setFormData] = useState({ 
    name: "", 
    username: "",
    email: "", 
    phone: "",
    password: "",
    confirmPassword: ""
  });
  
  const [isSuccess, setIsSuccess] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (formData.password !== formData.confirmPassword) {
      alert("Error: Password dan Konfirmasi Password tidak cocok!");
      return;
    }

    localStorage.setItem("user_netlab", JSON.stringify(formData));
    setIsSuccess(true);
  };

  if (isSuccess) {
    return (
      <div className="flex flex-col items-center justify-center gap-4 w-full max-w-md p-10 bg-white rounded-xl shadow-2xl border-t-4 border-pink-600 text-black my-8">
        <div className="bg-pink-100 p-4 rounded-full">
          <svg className="w-10 h-10 text-pink-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path>
          </svg>
        </div>
        <h2 className="text-3xl font-extrabold text-black">Registrasi Berhasil!</h2>
        <p className="text-center text-gray-500 mb-4">
          Akun untuk <strong>{formData.name}</strong> telah dibuat.
        </p>
        <Link href="/login" className="w-full text-center bg-black text-white p-3 rounded-lg hover:bg-gray-800 font-extrabold transition shadow-lg">
          LANJUT KE LOGIN
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4 w-full max-w-md p-8 bg-white rounded-xl shadow-2xl border-t-4 border-pink-600 text-black my-8">
      <div>
        <h2 className="text-3xl font-extrabold text-center text-black">Register</h2>
        <p className="text-center text-gray-500 mt-1">Buat akun Netlab Store kamu</p>
      </div>
      
      <div className="flex flex-col gap-1 mt-2">
        <label className="text-sm font-bold text-gray-800">Nama Lengkap</label>
        <input 
          type="text" 
          placeholder="Masukkan nama lengkap" 
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          onChange={(e) => setFormData({...formData, name: e.target.value})} 
          required 
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-bold text-gray-800">Username</label>
        <input 
          type="text" 
          placeholder="Masukkan username" 
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          onChange={(e) => setFormData({...formData, username: e.target.value})} 
          required 
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-bold text-gray-800">Email</label>
        <input 
          type="email" 
          placeholder="Masukkan email" 
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          onChange={(e) => setFormData({...formData, email: e.target.value})} 
          required 
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-bold text-gray-800">Nomor Telepon</label>
        <input 
          type="tel" 
          placeholder="Masukkan nomor telepon" 
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          onChange={(e) => setFormData({...formData, phone: e.target.value})} 
          required 
        />
      </div>

      <div className="flex flex-col gap-1">
        <label className="text-sm font-bold text-gray-800">Password</label>
        <input 
          type="password" 
          placeholder="Masukkan password" 
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          onChange={(e) => setFormData({...formData, password: e.target.value})} 
          required 
        />
      </div>

      <div className="flex flex-col gap-1 mb-2">
        <label className="text-sm font-bold text-gray-800">Konfirmasi Password</label>
        <input 
          type="password" 
          placeholder="Konfirmasi password" 
          className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-500 focus:border-pink-500"
          onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})} 
          required 
        />
      </div>

      <button type="submit" className="bg-pink-600 text-white p-3 rounded-lg hover:bg-pink-700 font-extrabold transition shadow-lg shadow-pink-600/30 mt-2">
        REGISTER
      </button>
    </form>
  );
}