"use client"; // Ye zaroori hai kyunki hum ismein interactivity use karenge

import { useState } from "react";
import { Search, MapPin, Phone, Droplet, User } from "lucide-react";

// Dummy Data (Filhal hum ye nakli donors dikhayenge)
const donors = [
  { id: 1, name: "Ali Khan", group: "A+", city: "Lahore", phone: "+92 300 1234567" },
  { id: 2, name: "Sara Ahmed", group: "O-", city: "Karachi", phone: "+92 321 9876543" },
  { id: 3, name: "Bilal Raza", group: "B+", city: "Islamabad", phone: "+92 333 5556667" },
  { id: 4, name: "Ayesha Malik", group: "AB+", city: "Lahore", phone: "+92 301 1122334" },
  { id: 5, name: "Usman Ghani", group: "O+", city: "Multan", phone: "+92 305 4433221" },
  { id: 6, name: "Fatima Noor", group: "A-", city: "Peshawar", phone: "+92 312 9988776" },
];

export default function FindDonor() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedGroup, setSelectedGroup] = useState("");

  // Filter Logic (Search kaise kaam karega)
  const filteredDonors = donors.filter((donor) => {
    return (
      (selectedGroup === "" || donor.group === selectedGroup) &&
      (donor.city.toLowerCase().includes(searchTerm.toLowerCase()) ||
       donor.name.toLowerCase().includes(searchTerm.toLowerCase()))
    );
  });

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* 1. Header Section */}
      <div className="bg-red-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Find a Blood Donor</h1>
        <p className="text-red-100 text-lg max-w-2xl mx-auto">
          Search by city or blood group to find heroes near you who are ready to help.
        </p>
      </div>

      {/* 2. Search & Filter Bar */}
      <div className="container mx-auto px-6 -mt-8">
        <div className="bg-white p-6 rounded-xl shadow-lg flex flex-col md:flex-row gap-4 items-center border border-gray-100">
          
          {/* Search Input */}
          <div className="relative flex-1 w-full">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <input 
              type="text" 
              placeholder="Search by City or Name..." 
              className="w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500"
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>

          {/* Dropdown for Blood Group */}
          <select 
            className="w-full md:w-48 py-3 px-4 border rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 bg-white"
            onChange={(e) => setSelectedGroup(e.target.value)}
          >
            <option value="">All Blood Groups</option>
            <option value="A+">A+</option>
            <option value="A-">A-</option>
            <option value="B+">B+</option>
            <option value="B-">B-</option>
            <option value="O+">O+</option>
            <option value="O-">O-</option>
            <option value="AB+">AB+</option>
            <option value="AB-">AB-</option>
          </select>

          <button className="bg-red-600 text-white px-8 py-3 rounded-lg font-bold hover:bg-red-700 transition w-full md:w-auto">
            Search
          </button>
        </div>
      </div>

      {/* 3. Donor Results Grid */}
      <div className="container mx-auto px-6 mt-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Available Donors</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDonors.map((donor) => (
            <div key={donor.id} className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-4">
                  <div className="bg-red-50 p-3 rounded-full">
                    <User className="text-red-600" size={24} />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900">{donor.name}</h3>
                    <div className="flex items-center gap-1 text-gray-500 text-sm">
                      <MapPin size={14} /> {donor.city}
                    </div>
                  </div>
                </div>
                <div className="bg-red-600 text-white font-bold px-3 py-1 rounded-full text-sm flex items-center gap-1">
                  <Droplet size={12} fill="white" /> {donor.group}
                </div>
              </div>
              
              <div className="border-t pt-4 mt-2">
                <button className="w-full flex items-center justify-center gap-2 border-2 border-red-600 text-red-600 font-bold py-2 rounded-lg hover:bg-red-600 hover:text-white transition">
                  <Phone size={18} /> Call Now
                </button>
              </div>
            </div>
          ))}

          {filteredDonors.length === 0 && (
            <div className="col-span-full text-center py-10 text-gray-500">
              No donors found matching your search.
            </div>
          )}
        </div>
      </div>

    </div>
  );
}