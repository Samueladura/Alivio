export default function Navbar() {
  return (
    <nav className="flex justify-between items-center px-10 md:px-20 py-6 bg-white z-50 relative">
      <h1 className="text-[#01996D] font-bold text-2xl tracking-tight">Alivio</h1>

      <div className="hidden md:flex gap-10 text-gray-800 text-sm font-medium">
        <a href="#" className="hover:text-[#01996D] transition-colors">Why Alivio</a>
        <a href="#" className="hover:text-[#01996D] transition-colors">Solutions</a>
        <a href="#" className="hover:text-[#01996D] transition-colors">Community</a>
        <a href="#" className="hover:text-[#01996D] transition-colors">Pricing</a>
      </div>

      <div className="flex items-center gap-6">
        <button className="text-gray-800 text-sm font-medium hover:text-[#01996D] transition-colors">Sign in</button>
        <button className="bg-[#01996D] text-white px-5 py-2.5 rounded text-sm hover:bg-[#01805b] transition-colors shadow-sm">
          Start Trial
        </button>
      </div>
    </nav>
  );
}