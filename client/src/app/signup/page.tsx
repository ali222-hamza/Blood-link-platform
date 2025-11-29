"use client";

import { useState } from "react";
import Link from "next/link";
import { User, Mail, Lock, ArrowRight, Heart, ShieldCheck } from "lucide-react";
import { useRouter } from "next/navigation";

export default function Signup() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Fake Signup Process (2 seconds delay)
    setTimeout(() => {
      setLoading(false);
      router.push("/login"); // Signup ke baad Login page par bhej dega
    }, 2000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 p-4">
      
      <div className="bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row w-full max-w-4xl border border-gray-100">
        
        {/* Left Side: Inspiration Section (Red Theme) */}
        <div className="md:w-1/2 bg-gradient-to-br from-red-700 to-red-900 p-10 text-white flex flex-col justify-center relative">
          <div className="absolute top-10 left-10 text-2xl font-bold opacity-50">BloodLink</div>
          
          <h2 className="text-4xl font-bold mb-4">Join the Movement</h2>
          <p className="text-red-100 mb-8 text-lg">
            Create an account today to become part of a community that saves lives. It only takes a minute.
          </p>

          <div className="space-y-4 text-red-200">
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-full"><Heart size={20} /></div>
              <span>Connect with donors instantly</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-full"><ShieldCheck size={20} /></div>
              <span>100% Secure & Private</span>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/10 p-2 rounded-full"><User size={20} /></div>
              <span>Manage your profile easily</span>
            </div>
          </div>
        </div>

        {/* Right Side: Signup Form */}
        <div className="md:w-1/2 p-10 md:p-14">
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Create Account</h2>
          <p className="text-gray-500 mb-6">Sign up to get started.</p>

          <form onSubmit={handleSignup} className="space-y-4">
            
            {/* Full Name */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Full Name</label>
              <div className="relative">
                <User className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input 
                  type="text" 
                  required 
                  placeholder="John Doe" 
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition"
                />
              </div>
            </div>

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
                  placeholder="Create a password" 
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition"
                />
              </div>
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-gray-700 font-medium mb-2">Confirm Password</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input 
                  type="password" 
                  required 
                  placeholder="Confirm password" 
                  className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none transition"
                />
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-2 text-sm text-gray-600 mt-2">
              <input type="checkbox" required className="mt-1 w-4 h-4 text-red-600 rounded focus:ring-red-500" />
              <span>
                I agree to the <a href="#" className="text-red-600 hover:underline">Terms of Service</a> and <a href="#" className="text-red-600 hover:underline">Privacy Policy</a>.
              </span>
            </div>

            {/* Submit Button */}
            <button 
              type="submit" 
              disabled={loading}
              className="w-full bg-red-600 text-white font-bold py-3 rounded-lg hover:bg-red-700 transition flex items-center justify-center gap-2 disabled:opacity-70 mt-4"
            >
              {loading ? "Creating Account..." : (
                <>Sign Up <ArrowRight size={20} /></>
              )}
            </button>
          </form>

          {/* Footer Link */}
          <div className="mt-6 text-center text-gray-600">
            Already have an account? {" "}
            <Link href="/login" className="text-red-600 font-bold hover:underline">
              Log In
            </Link>
          </div>
        </div>

      </div>
    </div>
  );
}