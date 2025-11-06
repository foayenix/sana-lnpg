import Navigation from "@/components/landing/Navigation";
import Hero from "@/components/landing/Hero";
import Problem from "@/components/landing/Problem";
import Solution from "@/components/landing/Solution";
import HealthGraph from "@/components/landing/HealthGraph";
import SocialProof from "@/components/landing/SocialProof";
import SANAIndex from "@/components/landing/SANAIndex";
import Technology from "@/components/landing/Technology";
import Market from "@/components/landing/Market";
import Enterprise from "@/components/landing/Enterprise";
import Pricing from "@/components/landing/Pricing";
import Roadmap from "@/components/landing/Roadmap";
import FinalCTA from "@/components/landing/FinalCTA";
import Footer from "@/components/landing/Footer";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pt-20">
        <Hero />
        <Problem />
        <Solution />
        <HealthGraph />
        <SocialProof />
        <SANAIndex />
        <Technology />
        <Market />
        <Enterprise />
        <Pricing />
        <Roadmap />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
