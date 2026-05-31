import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

const marqueeItems = [
  "Clean Water",
  "Solar Energy",
  "Medical Equity",
  "Youth Literacy",
  "Sustainable Care"
];

export default function VisionSection() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Track scroll progress for the sticky pin-and-scale effect
  const stickyRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress: stickyScroll } = useScroll({
    target: stickyRef,
    offset: ["start start", "end end"],
  });

  // Center image scale, dimensions, and border radius transformations
  const centerWidth = useTransform(stickyScroll, [0, 0.85], ["36vw", "100vw"]);
  const centerHeight = useTransform(stickyScroll, [0, 0.85], ["78vh", "100vh"]);
  const centerRadius = useTransform(stickyScroll, [0, 0.85], ["24px", "0px"]);

  // Side groups outward translations (moves them off screen)
  const leftGroupX = useTransform(stickyScroll, [0, 0.85], ["0vw", "-50vw"]);
  const rightGroupX = useTransform(stickyScroll, [0, 0.85], ["0vw", "50vw"]);

  // Overlay text fade and characters reveal
  const textOpacity = useTransform(stickyScroll, [0.65, 0.85], [0, 1]);
  const textScale = useTransform(stickyScroll, [0.65, 0.85], [0.92, 1]);

  return (
    <div ref={containerRef} className="relative w-full overflow-visible bg-pearl">
      {/* 1. ENDLESS INFINITE MARQUEE BANNER */}
      <section className="py-12 border-b border-dark-blue/5 background-color-gradient1 select-none marquee-container">
        {/* First full copy */}
        <div className="flex animate-marquee whitespace-nowrap gap-16 items-center pr-16 min-w-full flex-shrink-0">
          {marqueeItems.map((item, index) => (
            <div key={`copy1-${index}`} className="flex items-center gap-16 flex-shrink-0">
              {/* Custom SVG Hand from Reference */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="154"
                height="112"
                viewBox="0 0 154 112"
                fill="none"
                className="w-20 h-16 text-[#ff7c4d] flex-shrink-0"
              >
                <path
                  d="M76.9184 112C70.9404 112.013 65.06 110.506 59.8287 107.634C52.3191 103.604 43.245 103.817 35.9298 108.183C33.2296 109.775 30.0103 110.234 26.9727 109.451C23.9416 108.675 21.3388 106.722 19.7485 104.031L1.58708 73.0656C0.00984326 70.3553 -0.412006 67.1274 0.412269 64.1C1.2301 61.0792 3.2292 58.5046 5.96172 56.9522L36.7082 39.7781C43.7571 35.8257 51.9613 34.422 59.9259 35.7999C51.3516 11.0382 82.552 -11.2016 103.07 6.31532C130.46 -15.3216 164.498 23.6517 138.314 47.7859C145.869 48.5362 152.061 54.0799 153.625 61.4799C155.19 68.88 151.756 76.4353 145.155 80.1543L93.69 107.834C88.5298 110.577 82.7669 112.006 76.9184 112ZM48.3719 94.4185C54.1161 94.412 59.7696 95.8351 64.8257 98.5584C72.2705 102.634 81.273 102.692 88.7695 98.7201L140.092 71.125V71.1185C143.383 69.2685 144.583 65.135 142.798 61.8166C141.007 58.5046 136.885 57.2174 133.523 58.9315L107.418 72.1858C103.497 77.8846 96.3315 80.4009 89.6915 78.4151L64.6693 71.3707V71.3642C61.9433 70.5621 60.379 67.7224 61.1514 64.999C61.9237 62.2822 64.7473 60.6779 67.4927 61.4009L92.6379 68.492C95.5976 69.3005 98.6677 67.6187 99.5765 64.6948C100.485 61.7709 98.9014 58.6596 96.0002 57.6569L61.4303 46.7896C54.8877 44.7326 47.787 45.4571 41.7967 48.7948L11.0503 65.9689L11.0568 65.9754C10.7322 66.1371 10.4856 66.4282 10.3882 66.784C10.2909 67.1333 10.3428 67.5084 10.5375 67.8125L28.7122 98.8106C28.881 99.134 29.1731 99.3734 29.5236 99.4704C29.8741 99.5675 30.2505 99.5157 30.5556 99.3217C35.9364 96.1068 42.0948 94.412 48.3719 94.4185ZM74.8547 40.1522L99.0776 47.7659H99.0711C104.458 49.4671 108.547 53.8594 109.846 59.3383L114.324 57.0614L132.245 39.2017V39.2082C136.723 34.9906 138.417 28.6126 136.613 22.7455C132.069 10.8044 117.998 4.95702 106.963 16.8719H106.97C105.99 17.9586 104.601 18.5795 103.134 18.5926C101.673 18.5991 100.271 17.9975 99.2782 16.9237C96.325 13.1784 91.9242 10.8496 87.1536 10.5068C82.3829 10.1705 77.6967 11.8523 74.2372 15.1384C70.7777 18.431 68.8759 23.0172 68.9928 27.7846C69.1097 32.5455 71.2395 37.0342 74.8547 40.1522Z"
                  fill="currentColor"
                />
              </svg>
              <h1 className="text-4xl md:text-6xl font-black text-dark-blue tracking-tight select-none">
                {item}
              </h1>
            </div>
          ))}
        </div>
        {/* Second identical cloned copy for infinite seamless layout */}
        <div className="flex animate-marquee whitespace-nowrap gap-16 items-center pr-16 min-w-full flex-shrink-0" aria-hidden="true">
          {marqueeItems.map((item, index) => (
            <div key={`copy2-${index}`} className="flex items-center gap-16 flex-shrink-0">
              {/* Custom SVG Hand from Reference */}
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="154"
                height="112"
                viewBox="0 0 154 112"
                fill="none"
                className="w-20 h-16 text-[#ff7c4d] flex-shrink-0"
              >
                <path
                  d="M76.9184 112C70.9404 112.013 65.06 110.506 59.8287 107.634C52.3191 103.604 43.245 103.817 35.9298 108.183C33.2296 109.775 30.0103 110.234 26.9727 109.451C23.9416 108.675 21.3388 106.722 19.7485 104.031L1.58708 73.0656C0.00984326 70.3553 -0.412006 67.1274 0.412269 64.1C1.2301 61.0792 3.2292 58.5046 5.96172 56.9522L36.7082 39.7781C43.7571 35.8257 51.9613 34.422 59.9259 35.7999C51.3516 11.0382 82.552 -11.2016 103.07 6.31532C130.46 -15.3216 164.498 23.6517 138.314 47.7859C145.869 48.5362 152.061 54.0799 153.625 61.4799C155.19 68.88 151.756 76.4353 145.155 80.1543L93.69 107.834C88.5298 110.577 82.7669 112.006 76.9184 112ZM48.3719 94.4185C54.1161 94.412 59.7696 95.8351 64.8257 98.5584C72.2705 102.634 81.273 102.692 88.7695 98.7201L140.092 71.125V71.1185C143.383 69.2685 144.583 65.135 142.798 61.8166C141.007 58.5046 136.885 57.2174 133.523 58.9315L107.418 72.1858C103.497 77.8846 96.3315 80.4009 89.6915 78.4151L64.6693 71.3707V71.3642C61.9433 70.5621 60.379 67.7224 61.1514 64.999C61.9237 62.2822 64.7473 60.6779 67.4927 61.4089L92.6379 68.492C95.5976 69.3005 98.6677 67.6187 99.5765 64.6948C100.485 61.7709 98.9014 58.6596 96.0002 57.6569L61.4303 46.7896C54.8877 44.7326 47.787 45.4571 41.7967 48.7948L11.0503 65.9689L11.0568 65.9754C10.7322 66.1371 10.4856 66.4282 10.3882 66.784C10.2909 67.1333 10.3428 67.5084 10.5375 67.8125L28.7122 98.8106C28.881 99.134 29.1731 99.3734 29.5236 99.4704C29.8741 99.5675 30.2505 99.5157 30.5556 99.3217C35.9364 96.1068 42.0948 94.412 48.3719 94.4185ZM74.8547 40.1522L99.0776 47.7659H99.0711C104.458 49.4671 108.547 53.8594 109.846 59.3383L114.324 57.0614L132.245 39.2017V39.2082C136.723 34.9906 138.417 28.6126 136.613 22.7455C132.069 10.8044 117.998 4.95702 106.963 16.8719H106.97C105.99 17.9586 104.601 18.5795 103.134 18.5926C101.673 18.5991 100.271 17.9975 99.2782 16.9237C96.325 13.1784 91.9242 10.8496 87.1536 10.5068C82.3829 10.1705 77.6967 11.8523 74.2372 15.1384C70.7777 18.431 68.8759 23.0172 68.9928 27.7846C69.1097 32.5455 71.2395 37.0342 74.8547 40.1522Z"
                  fill="currentColor"
                />
              </svg>
              <h1 className="text-4xl md:text-6xl font-black text-dark-blue tracking-tight select-none">
                {item}
              </h1>
            </div>
          ))}
        </div>
      </section>

      {/* 2. CENTER PILL / EDITORIAL INFO */}
      <section className="py-20 md:py-28 px-6 md:px-12 flex justify-center text-center">
        <div className="w-full max-w-[58rem] flex flex-col gap-6">
          <div className="text-style-tagline">Our vision</div>
          <h2 className="text-3xl md:text-[3.25rem] font-bold leading-[1.2] text-dark-blue tracking-tight m-0">
            We imagine a future where kindness leads and progress follows.
          </h2>
          <p className="text-base md:text-lg text-dark-blue/80 font-medium leading-relaxed m-0 max-w-3xl mx-auto">
            Our work is grounded in the belief that every action has a compounding ripple effect. By directing solar arrays, clean water filters, and primary health clinics directly to local communities, we lay down permanent foundations for human flourishment.
          </p>
        </div>
      </section>

      {/* 3. IMMERSIVE ZOOM-PIN STICKY BLOCK (100% DECLARATIVE IN FRAMER MOTION) */}
      <div ref={stickyRef} className="relative w-full h-[180vh] bg-pearl">
        <div className="w-full h-screen sticky top-0 flex items-center justify-center overflow-hidden">
          {/* LEFT IMAGE GROUP */}
          <motion.div
            style={{ x: leftGroupX }}
            className="absolute left-6 md:left-12 z-10 flex items-center gap-6 pointer-events-none"
          >
            {/* small visual volunteer */}
            <div className="w-[14vw] h-[22vw] rounded-2xl overflow-hidden shadow-md hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=cover&w=600&q=80"
                alt="Community volunteer and child"
                className="w-full h-full object-cover"
              />
            </div>
            {/* small hands & beach */}
            <div className="flex flex-col gap-6 w-[12vw] h-[34vw] justify-center">
              <div className="w-full h-[45%] rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=cover&w=600&q=80"
                  alt="Team hands stacked"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full h-[45%] rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1500485035595-cbe6f645feb1?auto=format&fit=cover&w=600&q=80"
                  alt="Lush green organic farming terraces in golden sunlight"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          {/* LARGE MAIN ZOOMING CENTER CARD */}
          <motion.div
            style={{
              width: centerWidth,
              height: centerHeight,
              borderRadius: centerRadius,
            }}
            className="relative z-20 overflow-hidden shadow-2xl origin-center flex items-center justify-center"
          >
            <img
              src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=cover&w=1200&q=80"
              alt="Community water pump installation"
              className="w-full h-full object-cover select-none pointer-events-none"
            />
            {/* Dark shadow layer over central image */}
            <div className="absolute inset-0 bg-dark-blue/30 dark_gradient z-10" />

            {/* Slogan character overlay inside the zooming main card */}
            <motion.div
              style={{ opacity: textOpacity, scale: textScale }}
              className="absolute z-20 w-full max-w-[120rem] px-8 md:px-16 text-center select-none"
            >
              <h2 className="text-4xl md:text-7xl font-extrabold text-pearl tracking-tighter m-0 max-w-4xl mx-auto drop-shadow-md">
                — the ripple effect of care starts here.
              </h2>
            </motion.div>
          </motion.div>

          {/* RIGHT IMAGE GROUP */}
          <motion.div
            style={{ x: rightGroupX }}
            className="absolute right-6 md:right-12 z-10 flex items-center gap-6 pointer-events-none"
          >
            {/* small volunteers stack */}
            <div className="flex flex-col gap-6 w-[12vw] h-[34vw] justify-center">
              <div className="w-full h-[45%] rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?auto=format&fit=cover&w=600&q=80"
                  alt="Micro solar array installation"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="w-full h-[45%] rounded-2xl overflow-hidden shadow-md">
                <img
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=cover&w=600&q=80"
                  alt="Vibrant local community sharing resources in sunlight"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* small packing */}
            <div className="w-[14vw] h-[22vw] rounded-2xl overflow-hidden shadow-md hidden md:block">
              <img
                src="https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=cover&w=600&q=80"
                alt="Smiling child reading a book in a bright active classroom"
                className="w-full h-full object-cover"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}