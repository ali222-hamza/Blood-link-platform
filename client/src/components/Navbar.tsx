import Link from "next/link";

const Navbar = () => {
  return (
    <nav className="bg-white p-4 shadow-md border-b sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center">
        
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold text-gray-800">
          Blood<span className="text-red-600">Link</span>
        </Link>
        
        {/* Saare Menu Links Yahan Hain */}
        <ul className="hidden lg:flex gap-6 text-gray-600 font-medium">
          <li><Link href="/" className="hover:text-red-600 transition">Home</Link></li>
          <li><Link href="/find-donor" className="hover:text-red-600 transition">Find Donor</Link></li>
          <li><Link href="/donate" className="hover:text-red-600 transition">Donate</Link></li>
          <li><Link href="/banks" className="hover:text-red-600 transition">Blood Banks</Link></li>
          
          {/* Ye naye links hain */}
          <li><Link href="/campaigns" className="hover:text-red-600 transition">Campaigns</Link></li>
          <li><Link href="/about" className="hover:text-red-600 transition">About</Link></li>
          <li><Link href="/contact" className="hover:text-red-600 transition">Contact</Link></li>
        </ul>

        {/* Login & Signup Buttons */}
        <div className="flex items-center gap-4">
          <Link href="/login" className="text-gray-600 hover:text-red-600 font-medium">
            Login
          </Link>
          <Link href="/signup">
            <button className="bg-red-600 text-white px-5 py-2 rounded-lg font-bold hover:bg-red-700 transition">
              Sign Up
            </button>
          </Link>
        </div>

      </div>
    </nav>
  );
};

export default Navbar;