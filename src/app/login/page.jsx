"use client";

import React, { useState } from 'react';
import { loginUser } from '../api/authServices';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = async (e) => {
    e.preventDefault();
    setError('');
    try {
      await loginUser(email, password);
      globalThis.location.href = '/';
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4ecee]">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border-t-8 border-[#9d8189]">
        <h2 className="text-3xl font-bold text-[#6d595e] mb-2">Welcome Back</h2>
        <p className="text-slate-500 mb-8">Please enter your details to sign in.</p>

        {error && (
          <div className="bg-red-50 text-red-500 p-3 rounded-lg mb-6 text-sm border border-red-100">
            {error}
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-6">
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#8a7077] mb-2">Email Address</label>
            <input
              id="email"
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9d8189] focus:border-transparent transition"
              placeholder="name@company.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#8a7077] mb-2">Password</label>
            <input
              id="password"
              type="password"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-[#9d8189] focus:border-transparent transition"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
        <div className="text-right mt-2">
  <a
    href="/forgetpassword"
    className="text-sm text-[#9d8189] hover:underline"
  >
    Forgot Password?
  </a>
</div>
          <button
            type="submit"
            className="w-full bg-[#9d8189] hover:bg-[#8a7077] text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg shadow-mauve-200"
          >
            Sign In
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-8">
          Don't have an account? <a href="/signup" className="text-[#9d8189] font-bold hover:underline">Sign Up</a>
        </p>
      </div>
    </div>
  );
};

export default LoginPage;