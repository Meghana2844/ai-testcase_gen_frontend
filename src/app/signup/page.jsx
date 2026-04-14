"use client";
import React, { useState } from 'react';
import { signupUser } from '../api/authServices';

const SignupPage = () => {
  const [formData, setFormData] = useState({
    email: '',
    username: '',
    password: '',
    confirmPassword: ''
  });
  const [errors, setErrors] = useState({});

  const handleSignup = async (e) => {
    e.preventDefault();
    setErrors({});
  const emailRegex = /^[a-zA-Z][a-zA-Z0-9._%+-]*@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (!emailRegex.test(formData.email)) {
    setErrors({ email: ["Email must start with a letter and be valid."] });
    return; 
  }

    if (formData.password !== formData.confirmPassword) {
      setErrors({ password: ["Passwords do not match"] });
      return;
    }

    try {
      await signupUser(formData.email, formData.username, formData.password);
      globalThis.location.href = '/login';
    } catch (err) {
      setErrors(typeof err === 'object' ? err : { general: err.message });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4ecee] p-4">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border-t-8 border-[#9d8189]">
        <h2 className="text-3xl font-bold text-[#6d595e] mb-2">Create Account</h2>
        <p className="text-slate-500 mb-8">Join us to start generating test cases.</p>

        <form onSubmit={handleSignup} className="space-y-4">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-[#8a7077] mb-1">Username</label>
            <input
              id="username"
              type="text"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#9d8189] focus:outline-none"
              placeholder="johndoe"
              onChange={(e) => setFormData({...formData, username: e.target.value})}
              required
            />
            {errors.username && <p className="text-red-500 text-xs mt-1">{errors.username[0]}</p>}
          </div>

          <div>
            <label htmlFor="email" className="block text-sm font-medium text-[#8a7077] mb-1">Email Address</label>
            <input
              id="email"
              type="email"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#9d8189] focus:outline-none"
              placeholder="name@company.com"
              onChange={(e) => setFormData({...formData, email: e.target.value})}
              required
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email[0]}</p>}
          </div>

          <div>
            <label htmlFor="password" className="block text-sm font-medium text-[#8a7077] mb-1">Password</label>
            <input
              id="password"
              type="password"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#9d8189] focus:outline-none"
              placeholder="••••••••"
              onChange={(e) => setFormData({...formData, password: e.target.value})}
              required
            />
          </div>

          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-[#8a7077] mb-1">Confirm Password</label>
            <input
              id="confirmPassword"
              type="password"
              className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#9d8189] focus:outline-none"
              placeholder="••••••••"
              onChange={(e) => setFormData({...formData, confirmPassword: e.target.value})}
              required
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password[0]}</p>}
          </div>

          <button
            type="submit"
            className="w-full bg-[#9d8189] hover:bg-[#8a7077] text-white font-semibold py-3 rounded-xl transition-all duration-300 shadow-lg mt-4"
          >
            Create Account
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-8">
          Already have an account? <a href="/login" className="text-[#9d8189] font-bold hover:underline">Log In</a>
        </p>
      </div>
    </div>
  );
};

export default SignupPage;