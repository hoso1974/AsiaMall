import FeaturedProducts from "../components/FeaturedProducts";
import WhyChoose from "../components/WhyChoose";
import Stats from "../components/Stats";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MarketplaceGrid from "../components/MarketplaceGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <Navbar />
      <Hero />
      <Stats />
      <MarketplaceGrid />
      <FeaturedProducts />
      <WhyChoose />
    </main>
  );
}