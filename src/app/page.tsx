import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkidDivider from "@/components/SkidDivider";
import Activities from "@/components/Activities";
import Pricing from "@/components/Pricing";
import Safety from "@/components/Safety";
import Reviews from "@/components/Reviews";
import Location from "@/components/Location";
import MiniGame from "@/components/MiniGame";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";
import Speedometer from "@/components/Speedometer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <SkidDivider />
        <div id="activities">
          <Activities />
        </div>
        <SkidDivider />
        <Pricing />
        <SkidDivider />
        <Safety />
        <SkidDivider />
        <Reviews />
        <SkidDivider />
        <Location />
        <SkidDivider />
        <MiniGame />
        <SkidDivider />
        <CTA />
      </main>
      <Footer />
      <Speedometer />
    </>
  );
}
