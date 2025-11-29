// src/components/Footer.tsx
import Link from "next/link";
import { Facebook, Twitter, Instagram, Mail, Phone, MapPin } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white pt-16 pb-8">
      <div className="container mx-auto px-6 grid md:grid-cols-4 gap-8 mb-12">
        
        {/* Column 1: Brand Info */}
        <div>
          <h2 className="text-2xl font-bold mb-4">Blood<span className="text-red-600">Link</span></h2>
          <p className="text-gray-400 mb-6">
            Connecting blood donors with those in need. Simple, fast, and free.
            Together we can save lives.
          </p>
        </div>

        {/* Column 2: Quick Links */}
        <div>
          <h3 className="text-lg font-bold mb-4 border-b border-red-600 inline-block pb-1">Quick Links</h3>
          <ul className="space-y-2 text-gray-400">
            <li><Link href="/" className="hover:text-red-500 transition">Home</Link></li>
            <li><Link href="/about" className="hover:text-red-500 transition">About Us</Link></li>
            <li><Link href="/find-donor" className="hover:text-red-500 transition">Find Donor</Link></li>
            <li><Link href="/campaigns" className="hover:text-red-500 transition">Campaigns</Link></li>
          </ul>
        </div>

        {/* Column 3: Contact Info */}
        <div>
          <h3 className="text-lg font-bold mb-4 border-b border-red-600 inline-block pb-1">Contact Us</h3>
          <ul className="space-y-4 text-gray-400">
            <li className="flex items-center gap-3">
              <Phone size={18} className="text-red-500" /> 
              <span>+92 300 1234567</span>
            </li>
            <li className="flex items-center gap-3">
              <Mail size={18} className="text-red-500" /> 
              <span>support@bloodlink.com</span>
            </li>
            <li className="flex items-center gap-3">
              <MapPin size={18} className="text-red-500" /> 
              <span>Lahore, Pakistan</span>
            </li>
          </ul>
        </div>

        {/* Column 4: Newsletter / Social */}
        <div>
          <h3 className="text-lg font-bold mb-4 border-b border-red-600 inline-block pb-1">Follow Us</h3>
          <div className="flex gap-4 mb-6">
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-red-600 transition"><Facebook size={20} /></a>
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-red-600 transition"><Twitter size={20} /></a>
            <a href="#" className="bg-gray-800 p-3 rounded-full hover:bg-red-600 transition"><Instagram size={20} /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-800 pt-8 text-center text-gray-500 text-sm">
        <p>&copy; {new Date().getFullYear()} BloodLink Platform. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;