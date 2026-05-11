import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import axios from "axios";

function Login() {
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "http://localhost:3000/login",
        formData,
        { withCredentials: true }
      );

      const role = res.data.user.role;
      localStorage.setItem("user", JSON.stringify(res.data.user));
      alert("Login successful ✅");

      if (role === "user") {
        navigate("/");
      } else if (role === "admin") {
        navigate("/adminehome");
      }
    } catch (error) {
      alert(error.response?.data?.message || "Login failed ❌");
    }
  };

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden bg-gray-950">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-tr from-gray-950 via-gray-900 to-orange-950 opacity-90" />

      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Grid lines */}
        <div className="absolute top-0 left-1/4 w-px h-full bg-orange-500 opacity-10" />
        <div className="absolute top-0 left-3/4 w-px h-full bg-orange-500 opacity-10" />
        <div className="absolute top-1/3 left-0 w-full h-px bg-orange-500 opacity-10" />
        <div className="absolute top-2/3 left-0 w-full h-px bg-orange-500 opacity-10" />
        {/* Circles */}
        <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full border-2 border-orange-500 opacity-10" />
        <div className="absolute -top-20 -left-20 w-72 h-72 rounded-full border border-orange-400 opacity-10" />
        <div className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full border-2 border-orange-500 opacity-10" />
        <div className="absolute -bottom-20 -right-20 w-72 h-72 rounded-full border border-orange-400 opacity-10" />
      </div>

      {/* Left panel — visible on larger screens */}
      <div className="hidden lg:flex flex-col justify-center items-start px-16 w-1/2 z-10 h-full">
        <div className="space-y-6">
          <div className="w-14 h-1.5 bg-orange-500 rounded-full" />
          <h2 className="text-6xl font-black text-white uppercase leading-tight tracking-tight">
            Play<br />Hard.<br />
            <span className="text-orange-500">Shop</span><br />Smart.
          </h2>
          <p className="text-gray-400 text-lg max-w-xs leading-relaxed">
            Premium sports gear for champions. Get exclusive deals, track your orders, and level up your game.
          </p>
          <div className="flex gap-8 pt-4">
            <div>
              <p className="text-3xl font-black text-orange-500">500+</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Products</p>
            </div>
            <div>
              <p className="text-3xl font-black text-orange-500">50K+</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Athletes</p>
            </div>
            <div>
              <p className="text-3xl font-black text-orange-500">24/7</p>
              <p className="text-xs text-gray-500 uppercase tracking-widest">Support</p>
            </div>
          </div>
        </div>
      </div>

      {/* Right panel — login card */}
      <div className="relative z-10 w-full max-w-md mx-4 lg:mx-0 lg:mr-16">
        <div className="h-1.5 w-full bg-gradient-to-r from-orange-500 via-yellow-400 to-orange-500 rounded-t-2xl" />

        <div className="bg-gray-900 bg-opacity-95 backdrop-blur-sm rounded-b-2xl shadow-2xl px-8 py-10 border border-gray-800 border-t-0">
          {/* Header */}
          <div className="flex flex-col items-center mb-8">
            <div className="w-14 h-14 bg-orange-500 rounded-full flex items-center justify-center mb-3 shadow-lg shadow-orange-500/30">
              <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <h1 className="text-3xl font-black tracking-widest text-white uppercase">
              Quic<span className="text-orange-500">Kart</span>
            </h1>
            <p className="text-gray-400 text-sm tracking-widest uppercase mt-1 font-medium">Welcome Back, Athlete</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div className="group">
              <label className="block text-xs font-bold tracking-widest text-gray-400 uppercase mb-1.5">Username</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-gray-500 group-focus-within:text-orange-400 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </span>
                <input
                  type="text"
                  name="username"
                  placeholder="Enter your username"
                  value={formData.username}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="group">
              <label className="block text-xs font-bold tracking-widest text-gray-400 uppercase mb-1.5">Password</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-3 flex items-center text-gray-500 group-focus-within:text-orange-400 transition-colors">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                  </svg>
                </span>
                <input
                  type="password"
                  name="password"
                  placeholder="Enter password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full bg-gray-800 border border-gray-700 text-white placeholder-gray-500 rounded-xl pl-10 pr-4 py-3 text-sm focus:outline-none focus:border-orange-500 focus:ring-1 focus:ring-orange-500 transition-all"
                />
              </div>
            </div>

            {/* Submit */}
            <button
              type="submit"
              className="w-full mt-2 bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-400 hover:to-orange-500 text-white font-black tracking-widest uppercase py-3.5 rounded-xl transition-all duration-200 shadow-lg shadow-orange-500/30 hover:shadow-orange-500/50 hover:-translate-y-0.5 active:translate-y-0"
            >
              Sign In
            </button>

            <p className="text-center text-gray-500 text-sm pt-2">
              Not registered yet?{" "}
              <Link to="/register" className="text-orange-400 hover:text-orange-300 font-semibold transition-colors">
                Create Account
              </Link>
            </p>
          </form>
        </div>

        <p className="text-center text-gray-600 text-xs tracking-widest uppercase mt-4">
          ⚡ Your Game. Your Gear. Your Victory.
        </p>
      </div>
    </div>
  );
}

export default Login;