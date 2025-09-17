import HeroSection from "@/components/HeroSection";
import HowItWorks from "@/components/HowItWorks";
import Navigation from "@/components/Header";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navigation />
      <HeroSection />
      <HowItWorks />
      <Footer />
    </>
  );
}
