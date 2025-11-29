"use client";

import { Calendar, MapPin, Clock, Users, ArrowRight } from "lucide-react";

const campaigns = [
  {
    id: 1,
    title: "University Blood Drive",
    date: "Dec 15, 2025",
    time: "10:00 AM - 4:00 PM",
    location: "Punjab University, Lahore",
    organizer: "Red Crescent Society",
    description: "Join us for a mega blood donation camp at the main campus. Refreshments provided."
  },
  {
    id: 2,
    title: "City Hospital Emergency Drive",
    date: "Dec 20, 2025",
    time: "9:00 AM - 5:00 PM",
    location: "City Hospital, Karachi",
    organizer: "Indus Health Network",
    description: "Urgent need for O- and B+ blood groups. Help save lives in the emergency ward."
  },
  {
    id: 3,
    title: "Corporate Life Saver Event",
    date: "Jan 05, 2026",
    time: "11:00 AM - 3:00 PM",
    location: "Blue Area, Islamabad",
    organizer: "BloodLink Team",
    description: "Calling all corporate employees to participate in this noble cause during lunch hours."
  }
];

export default function Campaigns() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Header */}
      <div className="bg-red-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">Upcoming Campaigns</h1>
        <p className="text-red-100 text-lg max-w-2xl mx-auto">
          Participate in our blood donation drives. Join us to make a bigger impact together.
        </p>
      </div>

      {/* Campaigns Grid */}
      <div className="container mx-auto px-6 -mt-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {campaigns.map((camp) => (
            <div key={camp.id} className="bg-white rounded-xl shadow-lg border border-gray-100 overflow-hidden hover:shadow-xl transition flex flex-col">
              
              {/* Date Badge */}
              <div className="bg-gray-900 text-white p-4 flex justify-between items-center">
                <span className="flex items-center gap-2 font-medium">
                  <Calendar size={18} className="text-red-500" /> {camp.date}
                </span>
                <span className="text-sm bg-red-600 px-2 py-1 rounded text-white">Upcoming</span>
              </div>

              <div className="p-6 flex-1 flex flex-col">
                <h3 className="text-2xl font-bold text-gray-800 mb-2">{camp.title}</h3>
                <p className="text-gray-600 mb-4 text-sm flex-1">{camp.description}</p>
                
                <div className="space-y-3 text-sm text-gray-500 mb-6">
                  <div className="flex items-center gap-2">
                    <Clock size={16} className="text-red-600" /> {camp.time}
                  </div>
                  <div className="flex items-center gap-2">
                    <MapPin size={16} className="text-red-600" /> {camp.location}
                  </div>
                  <div className="flex items-center gap-2">
                    <Users size={16} className="text-red-600" /> Organized by {camp.organizer}
                  </div>
                </div>

                <button className="w-full bg-red-600 text-white py-3 rounded-lg font-bold hover:bg-red-700 transition flex items-center justify-center gap-2">
                  Register to Donate <ArrowRight size={18} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}