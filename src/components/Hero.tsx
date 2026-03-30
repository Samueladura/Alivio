import hero from "../assets/hero.png";

export default function Hero() {
  return (
    <section className="relative w-full h-[600px] lg:h-[750px] flex items-center">
      <div 
        className="absolute inset-0 z-0 bg-cover bg-right" 
        style={{ backgroundImage: `url(${hero})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white via-white/70 to-transparent w-full md:w-[60%] lg:w-[45%] hidden md:block"></div>
        <div className="absolute inset-0 bg-white/80 md:hidden block"></div>
      </div>

      <div className="relative z-10 px-10 md:px-20 max-w-2xl">
        <h1 className="text-[56px] lg:text-[72px] font-bold text-[#01996D] leading-[1.1] font-serif">
          Be aware,<br />Manage well.
        </h1>

        <p className="mt-6 text-gray-600 text-lg max-w-sm leading-relaxed">
          Everyone experiences stress in different ways.
          Let Alivio guide you, in a personalized journal experience, to overcome your stress.
        </p>

        <button className="mt-8 bg-[#01996D] text-white px-8 py-3.5 rounded hover:bg-[#01805b] font-medium transition-colors shadow-sm tracking-wide">
          Find Your Way
        </button>
      </div>
    </section>
  );
}