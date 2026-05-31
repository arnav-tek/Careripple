import { motion, useInView } from "framer-motion";
import type { Variants } from "framer-motion";
import { useRef, useEffect, useState } from "react";

// Count up / scramble animation component
interface ScrambleCountProps {
  value: string;
}

function ScrambleCount({ value }: ScrambleCountProps) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [displayValue, setDisplayValue] = useState("0");

  useEffect(() => {
    if (!isInView) return;

    const numericMatch = value.match(/\d+/);
    if (!numericMatch) {
      setDisplayValue(value);
      return;
    }

    const targetNumber = parseInt(numericMatch[0], 10);
    const suffix = value.replace(numericMatch[0], "");
    const prefix = value.split(numericMatch[0])[0] || "";

    const duration = 1800; // 1.8s duration
    const startTime = performance.now();
    let animationFrameId: number;

    const updateCount = (timestamp: number) => {
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);
      
      // Easing out cubic
      const easeProgress = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(easeProgress * targetNumber);

      setDisplayValue(`${prefix}${current}${suffix}`);

      if (progress < 1) {
        animationFrameId = requestAnimationFrame(updateCount);
      } else {
        setDisplayValue(value);
      }
    };

    animationFrameId = requestAnimationFrame(updateCount);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [value, isInView]);

  return <span ref={ref}>{displayValue}</span>;
}

const statsList = [
  {
    id: "purple-card",
    title: "Clean Water Systems Built",
    number: "412",
    desc: "Durable hand pumps, pipeline taps, and community filtration structures established across rural communities.",
    bgClass: "bg-[#e3d6e5]",
    texture: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=cover&w=800&q=80",
    blendMode: "multiply",
    textureOpacity: 0.2, // is-darken-20
    colSpan: "lg:col-span-1",
  },
  {
    id: "nurse-image",
    isImage: true,
    imgSrc: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=cover&w=800&q=80",
    alt: "Clinical primary health checkup",
    colSpan: "lg:col-span-1",
  },
  {
    id: "lightblue-card",
    title: "Direct Field Efficiency",
    number: "92%",
    desc: "of every dollar is spent on direct material procurement, solar hardware, medical resources, and school textbooks.",
    bgClass: "bg-[#7ed4ea]",
    texture: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=cover&w=800&q=80",
    blendMode: "multiply",
    textureOpacity: 0.4, // is-darken-40
    colSpan: "lg:col-span-1",
  },
  {
    id: "vermillion-card",
    title: "Active Micro-Grids Powered",
    number: "150+",
    desc: "Local clinics and classrooms continuously powered by solar cooperatives and battery storage.",
    bgClass: "bg-[#ff7c4d]", // vermillion-light accent
    texture: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=cover&w=800&q=80",
    blendMode: "overlay",
    textureOpacity: 0.4, // is-overlay-40
    colSpan: "lg:col-span-2",
  },
  {
    id: "speech-image",
    isImage: true,
    imgSrc: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=cover&w=800&q=80",
    alt: "Young students actively learning in a bright school classroom",
    colSpan: "lg:col-span-1",
  },
];

const containerVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.25, 0.1, 0.25, 1],
    },
  },
};

export default function StatsSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section id="stats" className="py-20 md:py-32 px-6 md:px-12 w-full overflow-hidden bg-pearl">
      <div className="max-w-[120rem] mx-auto">
        {/* Top title and description grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 mb-16 md:mb-24 items-start">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="text-3xl md:text-[3.25rem] font-bold leading-[1.15] text-dark-blue tracking-tight m-0">
              From local actions to continental change: The compounding ripple of your care
            </h2>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.1 }}
          >
            <p className="text-base md:text-lg text-dark-blue/80 font-medium leading-relaxed m-0">
              With every node we power, the cascade expands. In the past 12 months, we have deployed critical solar arrays, drilled multiple deep water wells, and supplied primary healthcare infrastructure directly to remote villages—turning your resources into a self-sustaining tide of growth.
            </p>
          </motion.div>
        </div>

        {/* Asymmetrical grid list */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={isInView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-[minmax(380px,_auto)]"
        >
          {statsList.map((item) => {
            if (item.isImage) {
              return (
                <motion.div
                  key={item.id}
                  variants={itemVariants}
                  className={`relative overflow-hidden rounded-3xl shadow-sm group ${item.colSpan} min-h-[380px]`}
                >
                  <img
                    src={item.imgSrc}
                    alt={item.alt}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </motion.div>
              );
            }

            return (
              <motion.div
                key={item.id}
                variants={itemVariants}
                className={`relative overflow-hidden rounded-3xl p-8 md:p-10 flex flex-col justify-between shadow-sm min-h-[380px] z-10 ${item.bgClass} ${item.colSpan}`}
              >
                {/* Texture overlay */}
                <div
                  className="absolute inset-0 w-full h-full bg-cover bg-center pointer-events-none select-none z-0"
                  style={{
                    backgroundImage: `url(${item.texture})`,
                    mixBlendMode: item.blendMode as any,
                    opacity: item.textureOpacity,
                  }}
                />

                {/* Content */}
                <div className="relative z-10">
                  <h3 className="text-lg md:text-xl font-bold text-dark-blue m-0 max-w-xs leading-snug">
                    {item.title}
                  </h3>
                </div>

                <div className="relative z-10 w-full">
                  <div className="text-left select-none mb-4">
                    <span
                      className="font-black leading-none text-dark-blue inline-block tracking-tighter"
                      style={{ fontSize: "clamp(4.5rem, 8.5vw, 9.5rem)" }}
                    >
                      <ScrambleCount value={item.number || "0"} />
                    </span>
                  </div>
                  
                  {/* Divider line */}
                  <div className="w-full h-[1px] bg-dark-blue/10 my-4" />

                  <p className="text-sm md:text-base font-semibold leading-relaxed text-dark-blue/70 m-0">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}