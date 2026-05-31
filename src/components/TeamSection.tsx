import { motion, useInView } from "framer-motion";
import { useRef } from "react";

export default function TeamSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-15%" });

  return (
    <section
      id="team"
      ref={containerRef}
      className="py-24 md:py-36 px-6 md:px-12 bg-pearl border-b border-dark-blue/5 flex justify-center text-center"
    >
      <div className="w-full max-w-[62rem]">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, ease: [0.25, 1, 0.5, 1] }}
          className="flex flex-col items-center"
        >
          {/* Eyebrow Label */}
          <div className="mb-6">
            <div className="text-style-tagline">Our team</div>
          </div>

          {/* Heading with styled editorial spans */}
          <h2 className="text-3xl md:text-[3.25rem] font-bold leading-[1.2] text-dark-blue tracking-tight max-w-4xl mb-0 select-none">
            Thanks to
            <span className="text-vermillion-light font-extrabold italic px-2">
              our advocates
            </span>
            , friends, and community partners. Thank you to
            <span className="text-blue font-extrabold italic px-2">
              our dedicated teams
            </span>
            on the field who made this cascade of care possible.
          </h2>

          {/* Centered compact CTA */}
          <div className="mt-10">
            <a
              data-wf--button--variant="full-blue"
              href="#footer"
              className="btn hover:scale-105"
            >
              <div>Get Involved</div>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}