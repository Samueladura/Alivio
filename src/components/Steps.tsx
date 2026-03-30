import img1 from "../assets/step1.png";
import img2 from "../assets/step2.png";
import img3 from "../assets/step3.png";

export default function Steps() {
  return (
    <section className="px-10 md:px-20 py-24 pb-32 max-w-[1440px] mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-10">
        <div className="max-w-xl">
          <p className="text-gray-800 tracking-widest text-sm font-semibold mb-4 uppercase">How it works</p>
          <h2 className="text-[#01996D] text-[40px] lg:text-[52px] font-bold font-serif leading-tight">
            Understand & Release<br/>the stress in 3 steps
          </h2>
        </div>
        <p className="text-gray-600 max-w-md text-base leading-relaxed mb-2">
          Alivio offers as many journals it takes, tackling different areas such as anxiety, overwhelmedness, sadness, or anger, and a variety of personal causes, to help you become aware of your emotions, and guide you in how to manage stress.
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-12 mt-24">
        <div className="relative mx-auto w-full max-w-[340px]">
          <div className="relative z-10 mb-[-1.5rem]">
            <span className="absolute -top-12 -left-6 text-[80px] font-bold text-[#E2F1E8] -z-10 leading-none">01</span>
            <h3 className="text-[28px] font-bold text-gray-900 ml-4 font-serif">Personalize</h3>
          </div>
          <p className="text-gray-600 text-[15px] mt-10 mb-8 ml-4 leading-relaxed pr-4">
            Answer a quick survey about how you express yourself, what causes you stress, and what area would you like to work on. This way, we can fully personalize your journal!
          </p>
          <img src={img1} className="rounded shadow-xl w-full object-cover" alt="Personalize" />
        </div>

        <div className="relative mx-auto w-full max-w-[340px] md:mt-24">
          <div className="relative z-10 mb-[-1.5rem]">
            <span className="absolute -top-12 -left-6 text-[80px] font-bold text-[#E2F1E8] -z-10 leading-none">02</span>
            <h3 className="text-[28px] font-bold text-gray-900 ml-4 font-serif">Write & Understand</h3>
          </div>
          <p className="text-gray-600 text-[15px] mt-10 mb-8 ml-4 leading-relaxed pr-4">
            Write, draw, reflect, understand. Alivio will guide you through the prompts and will help you manage your stress!
          </p>
          <img src={img2} className="rounded shadow-xl w-full object-cover" alt="Write & Understand" />
        </div>

        <div className="relative mx-auto w-full max-w-[340px] md:mt-8">
          <div className="relative z-10 mb-[-1.5rem]">
            <span className="absolute -top-12 -left-6 text-[80px] font-bold text-[#E2F1E8] -z-10 leading-none">03</span>
            <h3 className="text-[28px] font-bold text-gray-900 ml-4 font-serif">Alivio!</h3>
          </div>
          <p className="text-gray-600 text-[15px] mt-10 mb-8 ml-4 leading-relaxed pr-4">
            Now you are aware, and have a way to manage and overcome your own stress.<br/><br/>What are you waiting for? Alivio today!
          </p>
          <img src={img3} className="rounded shadow-xl w-full object-cover" alt="Alivio!" />
        </div>
      </div>
    </section>
  );
}