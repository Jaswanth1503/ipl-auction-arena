import HeroSection from "@/components/HeroSection";
import FeaturedPlayers from "@/components/FeaturedPlayers";

export default function Home() {

  return (

    <main className="bg-black min-h-[calc(100vh-90px)] overflow-x-hidden">

      {/* HERO SECTION */}
      <HeroSection />

      {/* FEATURED PLAYERS */}
      <section className="mt-20">

        <FeaturedPlayers />

      </section>

    </main>

  );
}