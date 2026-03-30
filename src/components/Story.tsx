import story from "../assets/story.png";

export default function Story() {
  return (
    <section className="bg-[#245852] text-white px-10 md:px-20 py-28 flex flex-col lg:flex-row items-center justify-between gap-16">
      <div className="max-w-xl mx-auto lg:mx-0 w-full">
        <h2 className="text-[40px] lg:text-[56px] font-bold font-serif leading-tight">
          Let's hear about<br/>Kayla's success story
        </h2>

        <p className="mt-6 text-gray-200 text-[18px] max-w-sm leading-relaxed">
          See how well Alivio works in a real customer's life.
        </p>

        <button className="mt-10 bg-[#01996D] text-white px-8 py-3.5 rounded hover:bg-[#01805b] font-medium transition-colors shadow">
          Let's get started
        </button>
      </div>

      <div className="relative w-full max-w-3xl mx-auto lg:mx-0 flex-shrink-0">
        <img src={story} alt="Story Video Thumbnail" className="rounded-xl w-full shadow-2xl object-cover h-[350px] lg:h-[450px]" />
        
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center shadow-lg border border-white/40 cursor-pointer hover:bg-white/30 transition-all">
            <div className="w-0 h-0 border-t-[10px] border-t-transparent border-l-[16px] border-l-white border-b-[10px] border-b-transparent ml-2 opacity-90"></div>
          </div>
        </div>
      </div>
    </section>
  );
}