import Image from "next/image";
import Navbar from "./sections/Navbar";
import HeroSection from "./sections/Hero";
import ServiceSection from "./sections/Services";

export default function Home() {
  return (
    <div className="bg-zinc-900">
      <Navbar />
      <HeroSection />
      <ServiceSection />
    </div>
  );
}
