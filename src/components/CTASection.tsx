import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";

const handPositions = [
  { id: 1, style: { left: "4%", top: "8%" }, rotate: 12, delay: 0 },
  { id: 2, style: { right: "6%", top: "10%" }, rotate: -15, delay: 0.1 },
  { id: 3, style: { left: "6%", bottom: "10%" }, rotate: 35, delay: 0.2 },
  { id: 4, style: { right: "8%", bottom: "12%" }, rotate: -25, delay: 0.3 },
  { id: 5, style: { left: "45%", top: "6%" }, rotate: -5, delay: 0.4 },
  { id: 6, style: { left: "3%", top: "45%" }, rotate: -20, delay: 0.5 },
  { id: 7, style: { right: "4%", top: "48%" }, rotate: 22, delay: 0.6 },
];

export default function CTASection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: "-100px" });

  return (
    <section className="py-20 md:py-32 px-6 md:px-12 w-full bg-pearl relative overflow-visible select-none">
      <div className="max-w-7xl mx-auto">
        <div
          ref={containerRef}
          id="container-draggable"
          className="relative w-full rounded-[36px] overflow-hidden shadow-xl cta_card min-h-[460px] md:min-h-[520px] flex items-center justify-center"
        >
          {/* Peach Gradient Background */}
          <div className="absolute inset-0 peach-gradient z-0" />
          
          {/* Textures */}
          <div className="grain z-10" />
          <div className="noise z-10" />

          {/* Centered Contents */}
          <div className="relative z-20 w-full max-w-4xl px-8 py-16 md:py-24 flex flex-col items-center justify-center text-center pointer-events-auto">
            <motion.h2
              initial={{ opacity: 0, y: 25 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
              className="text-2xl md:text-[2.75rem] font-bold leading-[1.2] text-dark-blue tracking-tight max-w-3xl m-0 pointer-events-none"
            >
              Be part of the ripple. Your support powers the physical systems, tools, and local leaders building a self-sustaining future — step by step.
            </motion.h2>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
              className="mt-8 md:mt-10"
            >
              <Link
                to="/donate"
                className="btn text-base font-bold px-10 py-4 shadow-sm"
                data-wf--button--variant="full-red"
              >
                Donate
              </Link>
            </motion.div>
          </div>

          {/* Draggable Hands */}
          {handPositions.map((hand) => (
            <motion.div
              key={hand.id}
              drag
              dragConstraints={containerRef}
              dragElastic={0.15}
              whileDrag={{ scale: 1.15, zIndex: 50, cursor: "grabbing" }}
              dragTransition={{ bounceStiffness: 400, bounceDamping: 20 }}
              initial={{ opacity: 0, scale: 0.8, rotate: hand.rotate }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{
                opacity: { duration: 0.6, delay: hand.delay },
                scale: { type: "spring", stiffness: 120, damping: 10, delay: hand.delay },
              }}
              style={{
                ...hand.style,
                position: "absolute",
              }}
              className="w-16 h-12 md:w-[96px] md:h-[70px] cursor-grab text-[#ff7c4d] z-30 select-none hidden sm:block"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 154 112"
                fill="none"
                className="w-full h-full text-current filter drop-shadow-sm active:scale-105 transition-transform"
              >
                <path
                  d="M76.9184 112C70.9404 112.013 65.06 110.506 59.8287 107.634C52.3191 103.604 43.245 103.817 35.9298 108.183C33.2296 109.775 30.0103 110.234 26.9727 109.451C23.9416 108.675 21.3388 106.722 19.7485 104.031L1.58708 73.0656C0.00984326 70.3553 -0.412006 67.1274 0.412269 64.1C1.2301 61.0792 3.2292 58.5046 5.96172 56.9522L36.7082 39.7781C43.7571 35.8257 51.9613 34.422 59.9259 35.7999C51.3516 11.0382 82.552 -11.2016 103.07 6.31532C130.46 -15.3216 164.498 23.6517 138.314 47.7859C145.869 48.5362 152.061 54.0799 153.625 61.4799C155.19 68.88 151.756 76.4353 145.155 80.1543L93.69 107.834C88.5298 110.577 82.7669 112.006 76.9184 112ZM48.3719 94.4185C54.1161 94.412 59.7696 95.8351 64.8257 98.5584C72.2705 102.634 81.273 102.692 88.7695 98.7201L140.092 71.125V71.1185C143.383 69.2685 144.583 65.135 142.798 61.8166C141.007 58.5046 136.885 57.2174 133.523 58.9315L107.418 72.1858C103.497 77.8846 96.3315 80.4009 89.6915 78.4151L64.6693 71.3707V71.3642C61.9433 70.5621 60.379 67.7224 61.1514 64.999C61.9237 62.2822 64.7473 60.6779 67.4927 61.4089L92.6379 68.492C95.5976 69.3005 98.6677 67.6187 99.5765 64.6948C100.485 61.7709 98.9014 58.6596 96.0002 57.6569L61.4303 46.7896C54.8877 44.7326 47.787 45.4571 41.7967 48.7948L11.0503 65.9689L11.0568 65.9754C10.7322 66.1371 10.4856 66.4282 10.3882 66.784C10.2909 67.1333 10.3428 67.5084 10.5375 67.8125L28.7122 98.8106C28.881 99.134 29.1731 99.3734 29.5236 99.4704C29.8741 99.5675 30.2505 99.5157 30.5556 99.3217C35.9364 96.1068 42.0948 94.412 48.3719 94.4185ZM74.8547 40.1522L99.0776 47.7659H99.0711C104.458 49.4671 108.547 53.8594 109.846 59.3383L114.324 57.0614L132.245 39.2017V39.2082C136.723 34.9906 138.417 28.6126 136.613 22.7455C132.069 10.8044 117.998 4.95702 106.963 16.8719H106.97C105.99 17.9586 104.601 18.5795 103.134 18.5926C101.673 18.5991 100.271 17.9975 99.2782 16.9237C96.325 13.1784 91.9242 10.8496 87.1536 10.5068C82.3829 10.1705 77.6967 11.8523 74.2372 15.1384C70.7777 18.431 68.8759 23.0172 68.9928 27.7846C69.1097 32.5455 71.2395 37.0342 74.8547 40.1522Z"
                  fill="currentColor"
                />
              </svg>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}