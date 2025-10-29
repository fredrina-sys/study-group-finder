import { HeroSection } from "@/components/HeroSection";
import { Navigation } from "@/components/Navigation";

const Home = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      <HeroSection />
    </div>
  );
};

export default Home;