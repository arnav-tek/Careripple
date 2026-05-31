import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

export default function MissionSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-15% 0px -15% 0px" });

  const missionText = "Our mission is to establish sustainable infrastructure and mobilize resources for ecological, medical, and educational networks on the ground. We believe that every family deserves access to fresh water, clean energy, primary healthcare, and bright futures.";
  const words = missionText.split(" ");

  return (
    <section
      id="mission"
      ref={containerRef}
      className="py-24 md:py-40 px-6 md:px-12 bg-pearl flex justify-center border-b border-dark-blue/5"
    >
      <div className="w-full max-w-[64rem]">
        {/* Editorial Heading Grid Wrapper */}
        <h2 className="text-3xl md:text-[3.25rem] font-bold leading-[1.2] text-dark-blue tracking-tight m-0 text-left">
          {/* Tagline sits inline in the heading with asymmetric space */}
          <span className="text-style-tagline mr-8 md:mr-16 inline-block align-middle select-none">
            Our Mission
          </span>

          {/* Staggered Word Reveal */}
          <span className="inline align-middle">
            {words.map((word, wIdx) => (
              <span key={wIdx} className="inline-block mr-[0.25em] whitespace-nowrap">
                {word.split("").map((char, cIdx) => (
                  <motion.span
                    key={`${wIdx}-${cIdx}`}
                    initial={{ opacity: 0.1 }}
                    animate={isInView ? { opacity: 1 } : { opacity: 0.1 }}
                    transition={{
                      duration: 0.45,
                      ease: "linear",
                      delay: wIdx * 0.04 + cIdx * 0.01,
                    }}
                    className="inline-block"
                  >
                    {char}
                  </motion.span>
                ))}
              </span>
            ))}
          </span>
        </h2>

        {/* Buttons Group */}
        <motion.div
          className="mt-12 flex flex-wrap items-center gap-6"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 1, 0.5, 1] }}
        >
          <a
            data-wf--button--variant="full-blue"
            href="#stats"
            className="btn"
          >
            <div>Our impact</div>
          </a>

          <Link
            to="/donate"
            className="inline-flex items-center gap-1.5 text-dark-blue font-bold text-sm no-underline hover:text-vermillion-light transition-colors group py-3"
          >
            <span>Donate</span>
            <svg
              width="16"
              height="16"
              viewBox="0 0 16 16"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="transform group-hover:translate-x-1 transition-transform duration-200"
            >
              <path
                d="M6 3L11 8L6 13"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}