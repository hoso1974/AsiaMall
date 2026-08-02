import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import MarketplaceGrid from "../components/MarketplaceGrid";

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-100">
      <Navbar />
      <Hero />
      <MarketplaceGrid />
    </main>
  );
}