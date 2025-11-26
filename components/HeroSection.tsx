

import { ArrowRight, Play, MapPin } from "lucide-react";
import Link from "next/link";
// import heroImage from "@/public/assets/heroImage.jpg";
// import Image from "next/image";

const HeroSection = () => {
  const stats = [
    { label: "Tonnes CO2e Sequestered", value: "2,847", increment: true },
    { label: "Hectares Under Restoration", value: "1,423", increment: true },
    { label: "Communities Funded", value: "67", increment: true },
    { label: "Credits Verified", value: "890", increment: true },
  ];

  return (
    <section className="relative min-h-screen bg-gradient-hero overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <img
          src="./heroImage.jpg"
          alt="Mangrove restoration aerial view"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-hero/80"></div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-20 left-10 w-4 h-4 bg-blue-600 rounded-full animate-float opacity-60"></div>
      <div className="absolute top-40 right-20 w-6 h-6 bg-orange-500 rounded-full animate-float opacity-40" style={{ animationDelay: '1s' }}></div>
      <div className="absolute bottom-32 left-20 w-3 h-3 bg-green-500 rounded-full animate-float opacity-50" style={{ animationDelay: '2s' }}></div>

      <div className="relative z-10 container mx-auto px-4 py-20">
        <div className="max-w-4xl mx-auto text-center">

          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-eco border border-white/20 rounded-full px-4 py-2 mb-8 animate-fade-in-up shadow-md shadow-orange-200 mt-5">
            <MapPin className="w-4 h-4 text-orange-500" />
            <span className="text-sm text-white/90">Coastal India • Verified by NCCR</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-6xl font-display font-bold text-white mb-6 leading-tight animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            From <span className="text-blue-600 bg-gradient-seafoam bg-clip-text">Mangrove</span>
            <br />
            to <span className="text-orange-500 bg-gradient-coral bg-clip-text">Marketplace</span>
          </h1>

          {/* Subtitle */}
          <p className="text-sm md:text-lg text-white/70 mb-8 max-w-3xl mx-auto leading-relaxed animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            BlueBlock is India's <strong>decentralized registry</strong>, turning verified blue carbon sequestration into transparent, high-impact carbon credits.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
            <Link  className="flex bg-green-500 shadow-glow hover:shadow-lg  transition-all font-display font-normal group gap-x-2 items-center align-center px-4 py-3 cursor-pointer rounded-full shadow-md shadow-green-200" href="/upload">
              Submit Project
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link  className="flex bg-transparent shadow-glow hover:shadow-lg  transition-all font-display font-normal group gap-x-3 items-center align-center px-4 py-3 cursor-pointer rounded-full border border-white/20 shadow-md shadow-orange-200"
            href="/marketplace">
              <Play className="w-5 h-5 group-hover:scale-110 transition-transform" />
              Explore Marketplace
            </Link>
          </div>

          {/* Live Stats Dashboard */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 animate-fade-in-up" style={{ animationDelay: '0.8s' }}>
            {stats.map((stat, index) => (
              <div key={index} className="bg-white/10 backdrop-blur-eco border border-white/20 rounded-xl p-6 hover:bg-white/15 transition-all group">
                <div className="text-2xl md:text-3xl font-bold text-white mb-2 group-hover:scale-105 transition-transform">
                  {stat.value}
                  {stat.increment && <span className="text-secondary animate-pulse">+</span>}
                </div>
                <div className="text-sm text-white/70">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;