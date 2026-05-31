import Header from "../components/Header";
import Footer from "../components/Footer";
import ShowcaseAccordion from "../components/ShowcaseAccordion";

export default function Showcase() {
  return (
    <>
      <Header />
      
      <main className="w-full bg-pearl min-h-screen pt-[4.5rem] select-none relative overflow-x-hidden">
        {/* Grain & Noise background overlay */}
        <div className="grain pointer-events-none opacity-[0.04]" />
        <div className="noise pointer-events-none opacity-[0.25]" />

        {/* 1. HERO HEADINGS */}
        <section className="py-16 md:py-24 px-6 md:px-12 text-center relative z-20">
          <div className="w-full max-w-[58rem] mx-auto flex flex-col gap-6">
            <div className="text-style-tagline text-vermillion">Interactive Showcase</div>
            <h1 className="text-4xl md:text-6xl font-black text-dark-blue tracking-tight m-0 leading-tight">
              Advanced Webflow Hover Card Interaction
            </h1>
            <p className="text-base md:text-lg text-dark-blue/80 font-semibold leading-relaxed m-0 max-w-3xl mx-auto">
              Make your website stand out with this super clean, smooth, and sweet hover interaction! Built with standard React layout styles, hardware-accelerated for maximum fluid performance.
            </p>
          </div>
        </section>

        {/* 2. DYNAMIC ACCORDION SLIDING PANELS */}
        <ShowcaseAccordion />
      </main>

      <Footer />
    </>
  );
}
