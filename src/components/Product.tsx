export default function Product() {
  return (
    <section className="px-10 md:px-20 py-24 pb-32 max-w-[1440px] mx-auto flex flex-col md:flex-row items-center justify-between gap-16 md:gap-24">
      
      {/* Left side: Image and Background Block */}
      <div className="relative w-full max-w-md lg:max-w-lg mx-auto md:mx-0 order-2 md:order-1 flex-1">
        {/* Light Green Box */}
        <div className="absolute top-10 -bottom-10 -left-6 lg:-left-12 right-24 bg-[#E2F1E8] rounded-2xl -z-10 w-[95%] h-[95%]"></div>
        
        <div className="w-full relative flex justify-end">
          <img 
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=600" 
            alt="Smiling User" 
            className="rounded-xl shadow-md w-[85%] md:w-[90%] object-cover h-[400px] lg:h-[480px]" 
          />
          
          {/* Customized Card Overlay */}
          <div className="absolute -bottom-8 left-0 bg-white rounded-xl shadow-[0_10px_40px_-10px_rgba(0,0,0,0.15)] p-5 w-[210px] flex flex-col items-center">
             <p className="text-[11px] text-gray-800 font-bold mb-3 uppercase tracking-wider">Customized For</p>
             <img 
               src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=150" 
               alt="Profile" 
               className="w-14 h-14 rounded-full object-cover mb-2 border-2 border-white shadow-sm" 
             />
             <p className="font-bold text-gray-800 text-sm">Mikayla</p>
             <p className="font-bold text-gray-900 mt-5 text-[14px] text-center">Your custom contents</p>
             <ul className="text-[13px] text-gray-500 mt-2 space-y-1 w-full text-center">
               <li>• Understand Your Stress</li>
               <li>• Anger Management</li>
             </ul>
          </div>
        </div>
      </div>

      {/* Right side: Text Block */}
      <div className="max-w-md w-full order-1 md:order-2 flex-1">
        <p className="text-gray-800 tracking-widest text-sm font-semibold mb-4 uppercase">Our product</p>
        <h2 className="text-[#01996D] text-[40px] lg:text-[52px] font-bold font-serif leading-[1.1]">
          You tell us your stress,<br/>We make your diary
        </h2>
        
        <p className="mt-6 text-gray-600 text-[17px] leading-relaxed mb-8">
          Everyone experiences it, and in different ways.<br/>
          Let Alivio guide you, in a personalized journal experience, to overcome your stress.
        </p>

        <button className="bg-[#01996D] text-white px-8 py-3.5 rounded hover:bg-[#01805b] font-medium transition-colors shadow-sm tracking-wide">
          Find Your Way
        </button>
      </div>

    </section>
  );
}
