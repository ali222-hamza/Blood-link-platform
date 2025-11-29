import Link from "next/link";
import { Heart, Search, Users, Activity, ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">
      
      {/* 1. HERO SECTION (Main Banner) */}
      <section className="relative bg-gradient-to-r from-red-600 to-red-800 text-white py-20 px-6">
        <div className="container mx-auto flex flex-col md:flex-row items-center justify-between">
          
          {/* Left Side: Text */}
          <div className="md:w-1/2 mb-10 md:mb-0 text-center md:text-left">
            <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
              Donate Blood, <br />
              <span className="text-red-200">Save a Life Today.</span>
            </h1>
            <p className="text-lg md:text-xl mb-8 text-red-100 max-w-lg mx-auto md:mx-0">
              Join our community of heroes. Find donors near you or register to save lives. 
              Every drop counts.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Link href="/find-donor">
                <button className="flex items-center justify-center gap-2 bg-white text-red-700 px-8 py-4 rounded-full font-bold text-lg hover:bg-gray-100 transition shadow-lg w-full sm:w-auto">
                  <Search size={20} /> Find Donor
                </button>
              </Link>
              <Link href="/donate">
                <button className="flex items-center justify-center gap-2 bg-red-900 bg-opacity-40 border border-red-300 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-opacity-60 transition w-full sm:w-auto">
                  <Heart size={20} /> Donate Now
                </button>
              </Link>
            </div>
          </div>

          {/* Right Side: Simple Illustration/Image Placeholder */}
          <div className="md:w-1/2 flex justify-center">
            <div className="relative w-80 h-80 md:w-96 md:h-96 bg-white/10 rounded-full flex items-center justify-center animate-pulse">
               <Heart size={150} className="text-red-200 opacity-80" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. STATS SECTION (Trust Markers) */}
      <section className="py-10 bg-gray-50 border-b">
        <div className="container mx-auto flex flex-wrap justify-center gap-10 md:gap-20 text-center">
          <div>
            <h3 className="text-4xl font-bold text-red-600">500+</h3>
            <p className="text-gray-600">Registered Donors</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-red-600">1,200+</h3>
            <p className="text-gray-600">Lives Saved</p>
          </div>
          <div>
            <h3 className="text-4xl font-bold text-red-600">50+</h3>
            <p className="text-gray-600">Blood Banks</p>
          </div>
        </div>
      </section>

      {/* 3. HOW IT WORKS (Features) */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold text-gray-800 mb-4">How It Works</h2>
          <p className="text-gray-500 mb-12 max-w-2xl mx-auto">
            Our platform connects those in need with those who can help. It's simple, fast, and free.
          </p>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Search className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">1. Find a Donor</h3>
              <p className="text-gray-600">Search for blood donors nearby based on blood group and location.</p>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Users className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">2. Connect Directly</h3>
              <p className="text-gray-600">Contact donors directly through our secure platform without delays.</p>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl shadow-lg border border-gray-100 hover:shadow-xl transition">
              <div className="bg-red-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
                <Activity className="text-red-600" size={32} />
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-800">3. Save a Life</h3>
              <p className="text-gray-600">Coordinate the donation and help someone in an emergency.</p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION (Bottom) */}
      <section className="bg-gray-900 text-white py-16 px-6 text-center">
        <h2 className="text-3xl font-bold mb-6">Ready to make a difference?</h2>
        <Link href="/signup">
          <button className="bg-red-600 px-10 py-4 rounded-lg font-bold hover:bg-red-700 transition flex items-center gap-2 mx-auto">
            Get Started Now <ArrowRight size={20} />
          </button>
        </Link>
      </section>

    </main>
  );
}