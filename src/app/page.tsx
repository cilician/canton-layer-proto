import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProblemSection from "@/components/ProblemSection";
import OmniChainSection from "@/components/OmniChainSection";
import SolutionSection from "@/components/SolutionSection";
import TechSection from "@/components/TechSection";
import WhyUsSection from "@/components/WhyUsSection";
import ImpactSection from "@/components/ImpactSection";
import EcosystemSection from "@/components/EcosystemSection";
import TeamSection from "@/components/TeamSection";
import RoadmapSection from "@/components/RoadmapSection";
import EvaluationSection from "@/components/EvaluationSection";
import CtaSection from "@/components/CtaSection";

export default function Home() {
  return (
    <main className="min-h-screen bg-cyber-void">
      <Navbar />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <OmniChainSection />
      <TechSection />
      <WhyUsSection />
      <ImpactSection />
      <EcosystemSection />
      <TeamSection />
      <RoadmapSection />
      <EvaluationSection />
      <CtaSection />
    </main>
  );
}
