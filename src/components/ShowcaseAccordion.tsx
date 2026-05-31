import { useState } from "react";
import { Link } from "react-router-dom";

const showcasePanels = [
  {
    number: "01",
    eyebrow: "Ecological Rebirth",
    heading: "Sustaining Our Soils & Forests",
    text: "We coordinate tree plantings, soil restoration, and permaculture training to revitalize rural ecosystems and guarantee permanent food security.",
    img: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=cover&w=800&q=80",
    gradient: "linear-gradient(135deg, rgba(21, 58, 67, 0.95) 0%, rgba(0, 187, 127, 0.82) 100%)",
    topGradient: "linear-gradient(to bottom, rgba(16, 185, 129, 0.5) 0%, rgba(12, 30, 34, 0) 100%)",
    link: "/about",
    btnText: "Explore Ecology",
    btnBg: "bg-emerald-600 hover:bg-emerald-500",
    // Premium custom SVG drawing for ecological rebirth (On/Off layers)
    svgOn: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-emerald-400">
        <path d="M50 10C35 30 20 45 20 65C20 80 32 90 50 90C68 90 80 80 80 65C80 45 65 30 50 10Z" fill="currentColor" />
        <path d="M50 30V80" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <path d="M50 50C50 50 65 45 70 35" stroke="white" strokeWidth="3" strokeLinecap="round" />
        <path d="M50 65C50 65 35 60 30 50" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    svgOff: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-pearl">
        <path d="M50 10C35 30 20 45 20 65C20 80 32 90 50 90C68 90 80 80 80 65C80 45 65 30 50 10Z" stroke="currentColor" strokeWidth="2" />
        <path d="M50 30V80" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    number: "02",
    eyebrow: "Potable Water Networks",
    heading: "Permanent Clean Water Networks",
    text: "We construct durable solar-powered water wells, industrial filtration systems, and pipeline distribution lines to deliver clean water directly to families.",
    img: "https://images.unsplash.com/photo-1508962914676-134849a727f0?auto=format&fit=cover&w=800&q=80",
    gradient: "linear-gradient(135deg, rgba(21, 58, 67, 0.95) 0%, rgba(56, 155, 180, 0.82) 100%)",
    topGradient: "linear-gradient(to bottom, rgba(56, 155, 180, 0.5) 0%, rgba(12, 30, 34, 0) 100%)",
    link: "/impact",
    btnText: "Explore Potable Water",
    btnBg: "bg-[#389bb4] hover:bg-[#2f8399]",
    // Premium custom SVG drawing for clean water ripples
    svgOn: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-blue-300">
        <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="4" />
        <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="3" />
        <circle cx="50" cy="50" r="10" stroke="currentColor" strokeWidth="2" fill="currentColor" />
        <path d="M50 10V30M50 70V90M10 50H30M70 50H90" stroke="white" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ),
    svgOff: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-pearl">
        <circle cx="50" cy="50" r="40" stroke="currentColor" strokeWidth="2" />
        <circle cx="50" cy="50" r="25" stroke="currentColor" strokeWidth="2" />
      </svg>
    ),
  },
  {
    number: "03",
    eyebrow: "Primary Care Clinics",
    heading: "Primary Health & Clinic Equity",
    text: "We establish brick-and-mortar clinics, deliver life-saving vaccinations, and train local community health practitioners to provide compassionate care.",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=cover&w=800&q=80",
    gradient: "linear-gradient(135deg, rgba(255, 124, 77, 0.95) 0%, rgba(255, 68, 1, 0.85) 100%)",
    topGradient: "linear-gradient(to bottom, rgba(255, 68, 1, 0.5) 0%, rgba(12, 30, 34, 0) 100%)",
    link: "/donate",
    btnText: "Explore Health Clinics",
    btnBg: "bg-vermillion hover:bg-vermillion-light",
    // Premium custom SVG drawing for primary care heartbeats
    svgOn: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-vermillion-light">
        <path d="M10 50H30L40 20L55 80L65 45L75 55L80 50H90" stroke="white" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M50 15C55 5 70 5 75 15C80 5 95 5 100 15C100 30 75 45 50 60C25 45 0 30 0 15C5 5 20 5 25 15C30 5 45 5 50 15Z" fill="currentColor" opacity="0.3" transform="scale(0.5) translate(50, 60)" />
      </svg>
    ),
    svgOff: (
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full text-pearl">
        <path d="M10 50H30L40 30L55 70L65 45L75 55L80 50H90" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
  },
];

export default function ShowcaseAccordion() {
  const [activeCard, setActiveCard] = useState<number | null>(1); // Defaults to center card

  return (
    <section className="w-full relative z-20">
      <div className="w-full min-h-[500px] md:h-[650px] flex flex-col md:flex-row items-stretch overflow-hidden bg-[#0c1e22]">
        
        {showcasePanels.map((panel, idx) => {
          const isActive = activeCard === idx;
          const isAnyActive = activeCard !== null;
          const isDimmed = isAnyActive && !isActive;

          return (
            <div
              key={idx}
              onMouseEnter={() => setActiveCard(idx)}
              onMouseLeave={() => setActiveCard(1)} // Reverts to center card
              style={{
                flexGrow: isActive ? 1.25 : isDimmed ? 0.875 : 1,
                flexShrink: 1,
                flexBasis: "0%",
              }}
              className="accordion-card h-[450px] md:h-full flex flex-col justify-between p-8 md:p-12 cursor-pointer select-none relative overflow-hidden"
            >
              {/* Layered Cross-fading Background Gradients */}
              <div
                style={{ 
                  background: panel.gradient,
                  opacity: isActive ? 0.95 : 0.04,
                  transition: "opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="absolute inset-0 z-0 rounded-none"
              />

              {/* Layered Cross-fading Background Textures */}
              <div
                style={{
                  opacity: isActive ? 0.75 : 0.02,
                  transition: "opacity 0.75s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="absolute inset-0 z-0 rounded-none overflow-hidden"
              >
                <img
                  src={panel.img}
                  alt=""
                  className="w-full h-full object-cover rounded-none filter brightness-[0.85] saturate-[0.8]"
                />
              </div>

              {/* Dark gradient overlay for text readability (Fades in dynamically) */}
              <div 
                className="absolute inset-0 z-10 rounded-none transition-opacity duration-700" 
                style={{ 
                  background: "linear-gradient(to top, rgba(12, 30, 34, 0.95) 0%, rgba(12, 30, 34, 0.4) 60%, rgba(12, 30, 34, 0.1) 100%)",
                  opacity: isActive ? 0.9 : 0.3
                }} 
              />

              {/* Themed Top-Down Gradient Curtain Overlay sliding down from the top on hover */}
              <div 
                className="absolute inset-0 z-10 rounded-none pointer-events-none" 
                style={{ 
                  background: panel.topGradient,
                  opacity: isActive ? 1 : 0,
                  transform: isActive ? "translateY(0%)" : "translateY(-100%)",
                  transition: "transform 0.8s cubic-bezier(0.16, 1, 0.3, 1), opacity 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                }} 
              />

              {/* SVG GRAPHICS LAYERS */}
              {/* Active graphic: floating, scaled up, and rotating slightly in bottom right */}
              <div
                style={{
                  position: "absolute",
                  right: "-3%",
                  bottom: "-3%",
                  width: "16rem",
                  height: "16rem",
                  opacity: isActive ? 0.35 : 0,
                  transform: isActive ? "scale(1.1) rotate(0deg)" : "scale(0.9) rotate(-12deg)",
                  transition: "all 0.75s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="z-10 pointer-events-none hidden md:block"
              >
                {panel.svgOn}
              </div>

              {/* Inactive outline graphic: scaled and rotated slightly in bottom right */}
              <div
                style={{
                  position: "absolute",
                  right: "-1%",
                  bottom: "-1%",
                  width: "14rem",
                  height: "14rem",
                  opacity: isDimmed ? 0.16 : 0,
                  transform: isDimmed ? "scale(1) rotate(0deg)" : "scale(0.85) rotate(-18deg)",
                  transition: "all 0.75s cubic-bezier(0.16, 1, 0.3, 1)",
                }}
                className="z-10 pointer-events-none hidden md:block"
              >
                {panel.svgOff}
              </div>

              {/* TOP CONTENT: Eyebrow */}
              <div className="relative z-20 flex justify-start items-baseline select-none">
                <span
                  style={{
                    transition: "all 0.5s ease",
                  }}
                  className={`text-base md:text-lg font-extrabold uppercase tracking-widest font-mono ${
                    isActive ? "text-pearl" : "text-pearl/40"
                  }`}
                >
                  {panel.eyebrow}
                </span>
              </div>

              {/* BOTTOM CONTENT: Heading and Link Button */}
              <div className="relative z-20 flex flex-col gap-6 select-none mt-auto">
                <h3
                  style={{
                    transition: "color 0.5s ease",
                  }}
                  className={`text-4xl md:text-[3.25rem] leading-[1.05] font-black tracking-tighter m-0 ${
                    isActive ? "text-pearl" : "text-pearl/75"
                  }`}
                >
                  {panel.heading}
                </h3>

                {/* Action Button: scales and highlights on hover */}
                <div className="mt-2 flex">
                  <Link
                    to={panel.link}
                    style={{
                      transition: "all 0.5s cubic-bezier(0.16, 1, 0.3, 1)",
                    }}
                    className={`px-6 py-3 text-xs md:text-sm font-mono font-bold uppercase tracking-wider rounded-lg border-2 border-pearl transition-all cursor-pointer ${
                      isActive
                        ? `${panel.btnBg} text-pearl shadow-[3px_3px_0px_0px_#fcfbfa] hover:translate-x-[1px] hover:translate-y-[1px] hover:shadow-[2px_2px_0px_0px_#fcfbfa] active:translate-x-[3px] active:translate-y-[3px] active:shadow-none`
                        : "bg-transparent text-pearl/50 border-pearl/20 hover:border-pearl/40 hover:text-pearl"
                    }`}
                  >
                    {panel.btnText}
                  </Link>
                </div>
              </div>

            </div>
          );
        })}

      </div>
    </section>
  );
}
