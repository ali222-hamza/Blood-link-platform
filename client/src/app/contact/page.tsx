"use client";

import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Header */}
      <div className="bg-red-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Get in Touch</h1>
        <p className="text-red-100 text-lg max-w-2xl mx-auto">
          Have questions or want to partner with us? We'd love to hear from you.
        </p>
      </div>

      <div className="container mx-auto px-6 -mt-8">
        <div className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl shadow-xl overflow-hidden">
          
          {/* Left Side: Contact Info */}
          <div className="bg-gray-900 text-white p-10 flex flex-col justify-center">
            <h2 className="text-2xl font-bold mb-6">Contact Information</h2>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="bg-gray-800 p-3 rounded-full"><Phone className="text-red-500" size={24} /></div>
                <div>
                  <p className="text-gray-400 text-sm">Call Us</p>
                  <p className="font-medium">+92 300 1234567</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-gray-800 p-3 rounded-full"><Mail className="text-red-500" size={24} /></div>
                <div>
                  <p className="text-gray-400 text-sm">Email Us</p>
                  <p className="font-medium">help@bloodlink.com</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-gray-800 p-3 rounded-full"><MapPin className="text-red-500" size={24} /></div>
                <div>
                  <p className="text-gray-400 text-sm">Visit Us</p>
                  <p className="font-medium">Arfa Tower, Lahore, Pakistan</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Form */}
          <div className="p-10">
            <h2 className="text-2xl font-bold text-gray-800 mb-6">Send a Message</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700 font-medium mb-2">Your Name</label>
                <input type="text" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" placeholder="John Doe" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Email Address</label>
                <input type="email" className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-gray-700 font-medium mb-2">Message</label>
                <textarea rows={4} className="w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-red-500 outline-none" placeholder="How can we help you?"></textarea>
              </div>
              <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition flex items-center justify-center gap-2">
                Send Message <Send size={18} />
              </button>
            </form>
          </div>

        </div>
      </div>
    </div>
  );
}