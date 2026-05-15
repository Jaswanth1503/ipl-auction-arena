import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import FeaturedPlayers from "@/components/FeaturedPlayers";

export default function Home() {

  return (

    <main className="bg-black min-h-screen">

      <Navbar />

      <HeroSection />

      <FeaturedPlayers />

    </main>

  );
}