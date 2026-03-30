export default function Footer() {
  return (
    <footer className="bg-[#245852] text-white px-10 md:px-20 py-24 pb-32">
      <div className="max-w-[1440px] mx-auto">
        <h2 className="text-3xl font-bold mb-10 w-fit">Alivio</h2>

        <div className="flex flex-col gap-6 text-gray-200 font-medium text-[16px]">
          <a href="#" className="hover:text-white transition-colors w-fit">Why Alivio</a>
          <a href="#" className="hover:text-white transition-colors w-fit">Solutions</a>
          <a href="#" className="hover:text-white transition-colors w-fit">Community</a>
          <a href="#" className="hover:text-white transition-colors w-fit">Pricing</a>
        </div>
      </div>
    </footer>
  );
}