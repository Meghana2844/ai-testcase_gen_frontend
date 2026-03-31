"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { verifyOTP } from "../api/authServices";

export default function ResetPasswordPage() {
  const [otp, setOtp] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState(null);
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(true);

  const router = useRouter();

  // load email safely
  useEffect(() => {
    const storedEmail = localStorage.getItem("reset_email");

    if (!storedEmail) {
      router.replace("/forgetpassword");
    } else {
      setEmail(storedEmail);
      setLoading(false);
    }
  }, [router]);

  if (loading) return null;

  const handleReset = async (e) => {
    e.preventDefault();

    setStatus({ type: "", message: "" });

    try {
      const res = await verifyOTP(email, otp, password);

      localStorage.removeItem("reset_email");

      setStatus({ type: "success", message: res.message });

      setTimeout(() => router.push("/login"), 1200);
    } catch (err) {
      setStatus({
        type: "error",
        message: err.error || "Reset failed",
      });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4ecee]">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border-t-8 border-[#9d8189]">

        <h2 className="text-3xl font-bold text-[#6d595e] mb-2">
          Reset Password
        </h2>
        <p className="text-slate-500 mb-8">
          Enter OTP and new password
        </p>

        {status.message && (
          <div
            className={`p-3 rounded-lg mb-6 text-sm ${
              status.type === "error"
                ? "bg-red-50 text-red-500"
                : "bg-green-50 text-green-600"
            }`}
          >
            {status.message}
          </div>
        )}

        <form onSubmit={handleReset} className="space-y-6">
          <input
            placeholder="Enter OTP"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#9d8189]"
            value={otp}
            onChange={(e) => setOtp(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="New Password"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#9d8189]"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button
            type="submit"
            className="w-full bg-[#9d8189] hover:bg-[#8a7077] text-white font-semibold py-3 rounded-xl transition"
          >
            Reset Password
          </button>
        </form>

        <p className="text-center text-sm text-slate-500 mt-8">
          Back to{" "}
          <a href="/login" className="text-[#9d8189] font-bold hover:underline">
            Login
          </a>
        </p>
      </div>
    </div>
  );
}