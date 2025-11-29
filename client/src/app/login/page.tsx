"use client";

import { useState } from "react";
import Link from "next/link";
import { Mail, Lock, ArrowRight, CheckCircle } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Fake Login Process (2 seconds delay)
    setTimeout(() => {
      setLoading(false);
      router.push("/"); // Login ke baad Home page par bhej dega
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row w-full max-w-4xl border border-gray-100">
        
        {/* Left Side: Welcome Section (Red Theme) */}
        <div className="md:w-1/2 bg-gradient-to-br from-red-700 to-red-900 p-10 text-white flex flex-col justify-center relative">
          <div className="absolute top-10 left-10 text-2xl font-bold opacity-50">BloodLink</div>
          
          <h2 className="text-4xl font-bold mb-4">Welcome Back!</h2>
          <p className="text-red-100 mb-8 text-lg">
            Log in to manage your donations, find donors, and save lives. Every login counts.
          </p>

          <div className="space-y-3 text-red-200">
            <div className="flex items-center gap-2">
              <CheckCircle size={20} /> Access Donor Dashboard
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} /> Track Your Donations
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle size={20} /> Emergency Alerts
            </div>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="md:w-1/2 p-10 md:p-14">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Sign In</h2>
          <p className="text-gray-500 mb-8">Please enter your details to continue.</p>

          <form onSubmit={handleLogin} className="space-y-6">
            
            {/* Email Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Email Address</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input 
                  type="email" 
                  required 
                  placeholder="name@example.com" 
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition"
                />
              </div>
            </div>

            {/* Password Input */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input 
                  type="password" 
                  required 
                  placeholder="••••••••" 
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition"
                />
              </div>
            </div>

            {/* Remember Me & Forgot Password */}
            <div className="flex justify-between items-center text-sm">
              <label className="flex items-center gap-2 text-gray-600 cursor-pointer">
                <input type="checkbox" className="w-4 h-4 text-red-600 rounded focus:ring-red-500" />
                Remember me
              </label>
              <a href="#" className="text-red-600 hover:underline font-medium">Forgot Password?</a>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2 disabled:opacity-70"
            >
              {loading ? "Signing In..." : (
                <>Sign In <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-8 text-center text-gray-600">
            Don't have an account? {" "}
            <Link href="/signup" className="text-red-600 font-bold hover:underline">
              Sign Up
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}