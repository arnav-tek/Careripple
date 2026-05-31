import Header from "../components/Header";
import Hero from "../components/Hero";
import MissionSection from "../components/MissionSection";
import EmpowerSection from "../components/EmpowerSection";
import TeamSection from "../components/TeamSection";
import VisionSection from "../components/VisionSection";
import StatsSection from "../components/StatsSection";
import ImpactCalculator from "../components/ImpactCalculator";
import ShowcaseAccordion from "../components/ShowcaseAccordion";
import CTASection from "../components/CTASection";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <MissionSection />
      <EmpowerSection />
      <TeamSection />
      <VisionSection />
      <StatsSection />
      <ImpactCalculator />
      
      {/* Interactive Core Impact Areas Showcase */}
      <section className="py-24 md:py-32 w-full bg-pearl relative overflow-hidden select-none border-t border-dark-blue/5">
        <div className="w-full text-center px-6 md:px-12 relative z-20 mb-16">
          <div className="w-full max-w-[58rem] mx-auto flex flex-col gap-6">
            <div className="text-style-tagline text-vermillion">Interactive Focus Areas</div>
            <h2 className="text-4xl md:text-5xl font-black text-dark-blue tracking-tight m-0 leading-tight">
              Explore Our Core Solutions
            </h2>
            <p className="text-base md:text-lg text-dark-blue/80 font-semibold leading-relaxed m-0 max-w-2xl mx-auto">
              Hover over each sector below to experience our high-impact networks, coordinates, and physical solutions on the ground.
            </p>
          </div>
        </div>
        <ShowcaseAccordion />
      </section>

      <CTASection />
      <Footer />
    </>
  );
}
