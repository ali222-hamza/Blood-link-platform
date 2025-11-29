"use client";

import { useState } from "react";
import { Building2, MapPin, Phone, Clock, Search, Navigation } from "lucide-react";

// Dummy Data 
const bloodBanks = [
  {
    id: 1,
    name: "Red Crescent Blood Center",
    city: "Lahore",
    address: "Queen's Road, Mojang Chungi",
    phone: "+92 42 36363636",
    timing: "24 Hours Open",
    availableGroups: ["A+", "B+", "O+", "AB+"]
  },
  {
    id: 2,
    name: "Indus Hospital Blood Bank",
    city: "Karachi",
    address: "Korangi Crossing, Karachi",
    phone: "+92 21 35112709",
    timing: "9:00 AM - 10:00 PM",
    availableGroups: ["O-", "A-", "B+", "AB-"]
  },
  {
    id: 3,
    name: "Fatimid Foundation",
    city: "Lahore",
    address: "Johar Town, Lahore",
    phone: "+92 42 35213678",
    timing: "24 Hours Open",
    availableGroups: ["All Groups Available"]
  },
  {
    id: 4,
    name: "Sundas Foundation",
    city: "Islamabad",
    address: "G-9 Markaz, Islamabad",
    phone: "+92 51 22334455",
    timing: "8:00 AM - 8:00 PM",
    availableGroups: ["A+", "O+", "B-"]
  },
  {
    id: 5,
    name: "PIMS Blood Bank",
    city: "Islamabad",
    address: "Sector G-8/3, Islamabad",
    phone: "+92 51 9261170",
    timing: "Emergency Only",
    availableGroups: ["Urgent Needs Only"]
  },
  {
    id: 6,
    name: "Civil Hospital Blood Bank",
    city: "Karachi",
    address: "Mission Road, Karachi",
    phone: "+92 21 99215740",
    timing: "24 Hours Open",
    availableGroups: ["A+", "B+", "AB+"]
  },
];

export default function BloodBanks() {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredBanks = bloodBanks.filter((bank) =>
    bank.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
    bank.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* 1. HEADER SECTION (RED THEME FIXED) */}
      <div className="bg-red-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Blood Banks Directory</h1>
        <p className="text-red-100 text-lg max-w-2xl mx-auto">
          Find registered blood banks and hospitals near you. Contact them directly for availability.
        </p>
      </div>

      {/* 2. Search Bar */}
      <div className="container mx-auto px-6 -mt-8 mb-12">
        <div className="bg-white p-4 rounded-xl shadow-lg flex items-center border border-gray-100 max-w-2xl mx-auto">
          <Search className="text-gray-400 ml-2" size={20} />
          <input 
            type="text" 
            placeholder="Search by Hospital Name or City..." 
            className="w-full px-4 py-2 outline-none text-gray-700"
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
      </div>

      {/* 3. Banks Grid */}
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {filteredBanks.map((bank) => (
            <div key={bank.id} className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-md transition group">
              
              {/* Card Header (Light Red Bg) */}
              <div className="bg-red-50 p-6 border-b border-red-100 flex items-start justify-between">
                <div>
                  <h3 className="text-xl font-bold text-gray-800 group-hover:text-red-600 transition">{bank.name}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
                    <MapPin size={14} /> {bank.city}
                  </div>
                </div>
                <div className="bg-white p-2 rounded-lg shadow-sm">
                  <Building2 className="text-red-600" size={24} />
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 space-y-4">
                
                <div className="flex items-center gap-3 text-gray-600">
                  <Clock size={18} className="text-gray-400" />
                  <span className="text-sm font-medium">{bank.timing}</span>
                </div>
                
                <div className="flex items-start gap-3 text-gray-600">
                  <Navigation size={18} className="text-gray-400 mt-1" />
                  <span className="text-sm">{bank.address}</span>
                </div>

                {/* Available Groups Badge */}
                <div className="pt-2">
                  <p className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Available Stock</p>
                  <div className="flex flex-wrap gap-2">
                    {bank.availableGroups.map((group, index) => (
                      <span key={index} className="bg-green-100 text-green-700 text-xs font-bold px-2 py-1 rounded-md">
                        {group}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Call Button (Black to Red Hover) */}
                <button className="w-full mt-4 bg-gray-900 text-white py-3 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-red-600 transition">
                  <Phone size={18} /> {bank.phone}
                </button>
              </div>
            </div>
          ))}

          {filteredBanks.length === 0 && (
            <div className="col-span-full text-center py-10 text-gray-500">
              No blood banks found for "{searchTerm}".
            </div>
          )}

        </div>
      </div>
    </div>
  );
}