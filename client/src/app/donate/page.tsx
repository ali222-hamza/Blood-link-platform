"use client";

import { useState } from "react";
import { Heart, User, MapPin, Phone, Calendar, CheckCircle, AlertCircle } from "lucide-react";

export default function Donate() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    // Yahan baad mein hum data backend par bhejenge
    setTimeout(() => setSubmitted(false), 3000); 
  };

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* 1. HEADER SECTION (RED THEME) */}
      <div className="bg-red-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Become a Hero</h1>
        <p className="text-red-100 text-lg max-w-2xl mx-auto">
          Fill out the form below to register as a donor. Your one decision can save up to three lives.
        </p>
      </div>

      <div className="container mx-auto grid md:grid-cols-3 gap-8 max-w-6xl -mt-8 px-6">
        
        {/* Left Side: Registration Form */}
        <div className="md:col-span-2 bg-white p-8 rounded-2xl shadow-lg border border-gray-100 z-10">
          <div className="flex items-center gap-3 mb-6 border-b pb-4">
            <Heart className="text-red-600 fill-current" size={28} />
            <h2 className="text-2xl font-bold text-gray-800">Donor Registration</h2>
          </div>

          {submitted ? (
            <div className="bg-green-50 border border-green-200 text-green-700 p-6 rounded-xl text-center animate-pulse">
              <CheckCircle className="mx-auto mb-2" size={40} />
              <h3 className="text-xl font-bold">Registration Successful!</h3>
              <p>Thank you for signing up to save lives.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                
                {/* Full Name */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Full Name</label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input required type="text" placeholder="Ali Khan" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
                  </div>
                </div>

                {/* Age */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Age (must be 18+)</label>
                  <input required type="number" min="18" placeholder="25" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Blood Group */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Blood Group</label>
                  <select className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none bg-white">
                    <option>A+</option>
                    <option>A-</option>
                    <option>B+</option>
                    <option>B-</option>
                    <option>O+</option>
                    <option>O-</option>
                    <option>AB+</option>
                    <option>AB-</option>
                  </select>
                </div>

                {/* City */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">City</label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input required type="text" placeholder="Lahore" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                {/* Phone */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Phone Number</label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input required type="tel" placeholder="0300 1234567" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
                  </div>
                </div>

                {/* Last Donation Date */}
                <div>
                  <label className="block text-gray-700 font-medium mb-2">Last Donation (Optional)</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input type="date" className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" />
                  </div>
                </div>
              </div>

              <button type="submit" className="w-full bg-red-600 text-white font-bold py-4 rounded-lg hover:bg-red-700 transition shadow-md text-lg">
                Register as Donor
              </button>
            </form>
          )}
        </div>

        {/* Right Side: Information Panel */}
        <div className="space-y-6 z-10 mt-4 md:mt-0">
          
          {/* Eligibility Card */}
          <div className="bg-white p-6 rounded-2xl shadow-md border border-gray-100">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <AlertCircle className="text-red-600" /> Eligibility
            </h3>
            <ul className="space-y-3 text-gray-600">
              <li className="flex gap-2"><CheckCircle size={18} className="text-green-500 mt-1" /> Age must be between 18 - 65.</li>
              <li className="flex gap-2"><CheckCircle size={18} className="text-green-500 mt-1" /> Weight should be above 50kg.</li>
              <li className="flex gap-2"><CheckCircle size={18} className="text-green-500 mt-1" /> Must not have donated in last 3 months.</li>
              <li className="flex gap-2"><CheckCircle size={18} className="text-green-500 mt-1" /> No major surgeries recently.</li>
            </ul>
          </div>

          {/* Why Donate Card */}
          <div className="bg-red-50 p-6 rounded-2xl border border-red-100">
            <h3 className="text-xl font-bold text-red-800 mb-4">Why Donate?</h3>
            <p className="text-red-700 mb-4">
              Blood cannot be manufactured. It can only come from generous donors like you.
            </p>
            <div className="text-sm text-red-600 font-medium">
              ❤️ 1 Donation = 3 Lives Saved
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}