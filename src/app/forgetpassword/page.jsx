"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { sendOTP } from "../api/authServices";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState({ type: "", message: "" });
  const [loading, setLoading] = useState(false);

  const router = useRouter();

  const handleSendOTP = async (e) => {
    e.preventDefault();

    setLoading(true);
    setStatus({ type: "", message: "" });

    try {
      const res = await sendOTP(email);

      // store email safely
      localStorage.setItem("reset_email", email);

      setStatus({ type: "success", message: res.message });

      setTimeout(() => router.push("/resetpassword"), 1200);
    } catch (err) {
      setStatus({
        type: "error",
        message: err.error || "Failed to send OTP",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#f4ecee]">
      <div className="bg-white p-10 rounded-2xl shadow-xl w-full max-w-md border-t-8 border-[#9d8189]">

        <h2 className="text-3xl font-bold text-[#6d595e] mb-2">
          Forgot Password
        </h2>
        <p className="text-slate-500 mb-8">
          Enter your email to receive OTP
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

        <form onSubmit={handleSendOTP} className="space-y-6">
          <input
            type="email"
            placeholder="Enter your email"
            className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-[#9d8189]"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#9d8189] hover:bg-[#8a7077] text-white font-semibold py-3 rounded-xl transition disabled:opacity-60"
          >
            {loading ? "Sending..." : "Send OTP"}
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