import Header from "@/components/layout/Header";
import Hero from "@/components/home/Hero";
import PressStrip from "@/components/home/PressStrip";
import PackLineup from "@/components/home/PackLineup";
import Subscribe from "@/components/home/Subscribe";
import TrustTeam from "@/components/home/TrustTeam";
import Testimonials from "@/components/home/Testimonials";
import EventTeaser from "@/components/home/EventTeaser";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Immersive parallax: Hero → How It Works → Ingredients → Trust → Landing */}
        <Hero />
        <PressStrip />
        <PackLineup />
        <TrustTeam />
        <Testimonials />
        <Subscribe />
        <EventTeaser />
      </main>
      <Footer />
    </>
  );
}
