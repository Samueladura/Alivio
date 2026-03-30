import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Steps from "../components/Steps";
import Story from "../components/Story";
import Product from "../components/Product";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <div className="font-sans antialiased text-gray-900 bg-white">
      <Navbar />
      <Hero />
      <Steps />
      <Story />
      <Product />
      <Footer />
    </div>
  );
}