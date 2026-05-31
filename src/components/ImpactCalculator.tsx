import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const carouselItems = [
  {
    title: "Clean Water Networks",
    img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Renewable Solar Grids",
    img: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Medical Equity Clinics",
    img: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Sustainable Agroforestry",
    img: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Sustainable Education",
    img: "https://images.unsplash.com/photo-1427504494785-3a9ca7044f45?auto=format&fit=crop&w=1000&q=80",
  },
  {
    title: "Grassroots Advocacy",
    img: "https://images.unsplash.com/photo-1544027993-37dbfe43562a?auto=format&fit=crop&w=1000&q=80",
  }
];

export default function ImpactCalculator() {
  const triggerRef = useRef<HTMLDivElement>(null);
  const wrapRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Responsive dynamic dimensions to keep the carousel perfectly centered without overflow
  const [dimensions, setDimensions] = useState({ cardWidth: 600, cardHeight: 380, translateZ: 600 });

  useEffect(() => {
    const handleResize = () => {
      const screenWidth = window.innerWidth;
      const screenHeight = window.innerHeight;
      const isMobile = screenWidth < 768;
      
      // Dynamic width capped to prevent horizontal overflow and excessive z-translate projection
      const cardWidth = isMobile 
        ? Math.min(300, screenWidth * 0.8) 
        : Math.min(760, screenWidth * 0.65);
        
      // Dynamic height to keep vertical layout comfortable and spacious, preventing overlaps
      const cardHeight = isMobile
        ? Math.min(280, screenHeight * 0.38)
        : Math.min(440, screenHeight * 0.48);
        
      const rotateAmount = 360 / carouselItems.length;
      const zTranslate = 2 * Math.tan((rotateAmount / 2) * (Math.PI / 180));
      const gap = isMobile ? 30 : 60;
      const translateZ = (cardWidth / zTranslate) + gap;
      
      setDimensions({ cardWidth, cardHeight, translateZ });
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (!triggerRef.current || !wrapRef.current) return;

    // Set initial 3D transforms directly in GSAP to prevent CSS parsing conflicts
    // Using perspective scale of 3.6 for realistic depth without visual overlap distortion
    gsap.set(wrapRef.current, {
      z: -dimensions.translateZ,
      rotationX: -4,
      transformPerspective: dimensions.translateZ * 3.6
    });

    // Rotate timeline with buttery-smooth easing scrub
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: triggerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 1.2,
        onUpdate: (self) => {
          const progress = self.progress;
          const index = Math.round(progress * (carouselItems.length - 1));
          setActiveIndex(Math.min(carouselItems.length - 1, Math.max(0, index)));
        }
      }
    });

    tl.fromTo(
      wrapRef.current,
      { rotationY: 0 },
      { 
        rotationY: -(360 - 360 / carouselItems.length),
        duration: 10,
        ease: "none"
      }
    );

    return () => {
      tl.kill();
      ScrollTrigger.getAll().forEach(st => st.kill());
    };
  }, [dimensions]);

  const scrollToStep = (index: number) => {
    if (!triggerRef.current) return;
    const scrollMin = triggerRef.current.offsetTop;
    const scrollMax = scrollMin + triggerRef.current.offsetHeight - window.innerHeight;
    const step = (scrollMax - scrollMin) / (carouselItems.length - 1);
    const targetScroll = scrollMin + index * step;
    
    window.scrollTo({
      top: targetScroll,
      behavior: "smooth"
    });
  };

  const handlePrev = () => {
    if (activeIndex > 0) {
      scrollToStep(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < carouselItems.length - 1) {
      scrollToStep(activeIndex + 1);
    }
  };

  return (
    <div ref={triggerRef} className="relative w-full overflow-visible select-none bg-pearl" style={{ height: "300vh" }}>
      <div className="w-full h-screen sticky top-0 flex flex-col items-center justify-between py-12 overflow-hidden bg-pearl">
        
        {/* Grain & Noise background overlay */}
        <div className="grain pointer-events-none opacity-[0.04]" />
        <div className="noise pointer-events-none opacity-[0.25]" />

        {/* Section Header Title (Light Theme aligned) with translate3d layer isolation */}
        <div className="relative z-30 text-center px-6 mt-2 select-none" style={{ transform: "translate3d(0, 0, 0)" }}>
          <div className="text-style-tagline mb-3 text-vermillion">Our Impact</div>
          <h2 className="text-2xl md:text-4xl font-extrabold text-dark-blue tracking-tight m-0 max-w-2xl mx-auto leading-tight">
            Explore the compounding ripples of our care systems
          </h2>
        </div>

        {/* 3D Cylinder Carousel Container */}
        <div 
          className="relative flex items-center justify-center w-full flex-1 my-2" 
          style={{ 
            perspective: `${dimensions.translateZ * 3.6}px`,
            perspectiveOrigin: "center center"
          }}
        >
          {/* Carousel Cylinder Wrap - Direct GSAP target */}
          <div 
            ref={wrapRef}
            className="relative flex items-center justify-center z-10"
            style={{ 
              transformStyle: "preserve-3d",
              width: `${dimensions.cardWidth}px`,
              height: `${dimensions.cardHeight}px`,
            }}
          >
            {carouselItems.map((item, idx) => {
              const active = activeIndex === idx;
              const angle = (360 / carouselItems.length) * idx;
              
              return (
                <div
                  key={idx}
                  className="absolute top-0 left-0"
                  style={{
                    transform: `rotateY(${angle}deg) translateZ(${dimensions.translateZ}px)`,
                    transformStyle: "preserve-3d",
                    width: `${dimensions.cardWidth}px`,
                    height: `${dimensions.cardHeight}px`,
                    zIndex: active ? 30 : 10,
                  }}
                >
                  {/* Inner card: Animated separately to isolate GSAP transforms from CSS transitions */}
                  <div
                    className="w-full h-full rounded-[2.5rem] overflow-hidden shadow-2xl border select-none transition-all duration-500 ease-out"
                    style={{
                      transform: active ? 'scale(1.05)' : 'scale(0.9)',
                      opacity: active ? 1 : 0.28,
                      filter: active ? "none" : "blur(1px)",
                      border: active ? "1px solid rgba(21, 58, 67, 0.15)" : "1px solid rgba(21, 58, 67, 0.04)",
                      backfaceVisibility: "visible",
                    }}
                  >
                    <img
                      src={item.img}
                      alt={item.title}
                      className="w-full h-full object-cover pointer-events-none"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/15 to-transparent z-10" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Navigation Arrow buttons */}
        <div className="flex gap-4 mt-6 z-30 select-none">
          <button
            onClick={handlePrev}
            disabled={activeIndex === 0}
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold bg-vermillion-light text-pearl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-vermillion hover:scale-105 active:scale-95 transition-all cursor-pointer border-none shadow-md"
            aria-label="Previous slide"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
              <line x1="19" y1="12" x2="5" y2="12" />
              <polyline points="12 19 5 12 12 5" />
            </svg>
          </button>
          <button
            onClick={handleNext}
            disabled={activeIndex === carouselItems.length - 1}
            className="w-12 h-12 rounded-full flex items-center justify-center font-bold bg-vermillion-light text-pearl disabled:opacity-30 disabled:cursor-not-allowed hover:bg-vermillion hover:scale-105 active:scale-95 transition-all cursor-pointer border-none shadow-md"
            aria-label="Next slide"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3.5">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </button>
        </div>

      </div>
    </div>
  );
}
