import { Heart, Globe, ShieldCheck } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      
      {/* Header */}
      <div className="bg-red-700 text-white py-16 px-6 text-center">
        <h1 className="text-4xl font-bold mb-4">About Us</h1>
        <p className="text-red-100 text-lg max-w-2xl mx-auto">
          We are on a mission to solve the blood shortage problem in Pakistan through technology.
        </p>
      </div>

      <div className="container mx-auto px-6 mt-12">
        
        {/* Mission Section */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 mb-12 flex flex-col md:flex-row items-center gap-10">
          <div className="md:w-1/2">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Our Mission</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              Every day, thousands of people struggle to find blood donors in emergencies. 
              <strong>BloodLink</strong> bridges the gap between donors and patients. 
              Our goal is to create a centralized platform where finding blood is as easy as sending a message.
            </p>
          </div>
          <div className="md:w-1/2 flex justify-center">
             {/* Icon Placeholder */}
             <div className="bg-red-50 p-10 rounded-full">
               <Heart size={100} className="text-red-600" />
             </div>
          </div>
        </div>

        {/* Features / Values */}
        <div className="grid md:grid-cols-3 gap-8 text-center">
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <Globe className="mx-auto text-red-600 mb-4" size={40} />
            <h3 className="text-xl font-bold mb-2">Nationwide Network</h3>
            <p className="text-gray-500">Connecting donors from Karachi to Khyber.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <ShieldCheck className="mx-auto text-red-600 mb-4" size={40} />
            <h3 className="text-xl font-bold mb-2">Verified Donors</h3>
            <p className="text-gray-500">Ensuring safety and trust in every connection.</p>
          </div>
          <div className="bg-white p-8 rounded-xl shadow-sm border border-gray-100">
            <Heart className="mx-auto text-red-600 mb-4" size={40} />
            <h3 className="text-xl font-bold mb-2">Save Lives</h3>
            <p className="text-gray-500">A non-profit initiative to help humanity.</p>
          </div>
        </div>

      </div>
    </div>
  );
}