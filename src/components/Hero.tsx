import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const containerRef = useRef<HTMLElement>(null);
  
  // Custom hook for tracking scroll position on this specific container for subtle parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const bgY = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.08]);

  const word1 = "Care";
  const word2 = "Ripple";

  return (
    <section
      ref={containerRef}
      className="relative w-full px-4 md:px-8 pt-[4.5rem] pb-8 md:pb-12 bg-pearl"
    >
      <div className="relative w-full h-[85vh] md:h-[88vh] rounded-[2rem] overflow-hidden flex items-end px-6 md:px-16 pb-12 md:pb-20 shadow-2xl">
        {/* Background Visuals Layer with Scroll Parallax */}
        <motion.div
          className="absolute inset-0 z-0 origin-center"
          style={{ y: bgY, scale: bgScale }}
          initial={{ scale: 1.08, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 3.5, ease: [0.25, 1, 0.5, 1] }}
        >
          <img
            src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=cover&w=1920&q=80"
            alt="Uplifting hands carefully planting a green tree sprout in rich soil"
            className="w-full h-full object-cover"
          />
          {/* Noise and dark overlays inside hero visuals */}
          <div className="noise is-hero" />
          <div className="dark_gradient" />
        </motion.div>
 
        {/* Content Overlay */}
        <div className="relative z-10 w-full max-w-[120rem] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end">
            {/* Headline Block (low-left aligned) */}
            <div className="lg:col-span-8">
              <h1
                className="font-black leading-[0.8] text-vermillion-light tracking-tighter m-0 flex flex-wrap"
                style={{ fontSize: "clamp(3.5rem, 13vw, 220px)" }}
              >
                <span className="inline-block whitespace-nowrap">
                  {word1.split("").map((char, index) => (
                    <motion.span
                      key={`w1-${index}`}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.8,
                        ease: [0.34, 1.56, 0.64, 1],
                        delay: 0.3 + Math.random() * 0.5,
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
                <span className="inline-block whitespace-nowrap">
                  {word2.split("").map((char, index) => (
                    <motion.span
                      key={`w2-${index}`}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.8,
                        ease: [0.34, 1.56, 0.64, 1],
                        delay: 0.3 + Math.random() * 0.5,
                      }}
                      className="inline-block"
                    >
                      {char}
                    </motion.span>
                  ))}
                </span>
              </h1>
            </div>

            {/* Paragraph Text (aligned to the right/bottom) */}
            <motion.div
              className="lg:col-span-4"
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.2, ease: [0.25, 1, 0.5, 1], delay: 1.2 }}
            >
              <p className="text-white text-base md:text-lg font-semibold leading-relaxed max-w-sm mb-0 opacity-90">
                Cascading community care, ecological restoration, and clean water networks directly to families on the ground.
              </p>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}