import { motion, AnimatePresence, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Logo from "./Logo";

export default function Footer() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("loading");
    // Simulate API request
    setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 1200);
  };

  return (
    <footer
      id="footer"
      className="relative w-full background-color-gradient2 px-6 md:px-12 pt-20 pb-10 select-none overflow-hidden"
    >
      <div className="max-w-[120rem] mx-auto flex flex-col gap-16">
        {/* Footer Top Content */}
        <div className="w-full flex flex-col lg:flex-row justify-between gap-12 items-start">
          {/* Brand/Logo column */}
          <div className="flex flex-col items-start gap-4 max-w-sm">
            <Link
              to="/"
              className="text-2xl font-black text-dark-blue leading-none tracking-tight no-underline hover:opacity-85 transition-opacity flex items-center gap-3"
            >
              <Logo size={36} />
              <span>CareRipple</span>
            </Link>
            <p className="text-sm md:text-base font-semibold leading-relaxed text-dark-blue/70 m-0">
              Be the first to hear about our impacts and new volunteer opportunities!
            </p>
          </div>

          {/* Navigation Links Column */}
          <div className="flex flex-col gap-4 min-w-[140px] mt-2 lg:mt-0">
            <div className="text-sm font-bold text-dark-blue tracking-wider uppercase">
              Explore
            </div>
            <nav className="flex flex-col gap-2.5">
              <Link to="/" className="text-sm font-semibold text-dark-blue/70 no-underline hover:text-vermillion-light transition-colors">Home</Link>
              <Link to="/about" className="text-sm font-semibold text-dark-blue/70 no-underline hover:text-vermillion-light transition-colors">Our Mission</Link>
              <Link to="/impact" className="text-sm font-semibold text-dark-blue/70 no-underline hover:text-vermillion-light transition-colors">Our Impact</Link>
              <Link to="/showcase" className="text-sm font-semibold text-dark-blue/70 no-underline hover:text-vermillion-light transition-colors">Showcase Interaction</Link>
              <Link to="/contact" className="text-sm font-semibold text-dark-blue/70 no-underline hover:text-vermillion-light transition-colors">Get In Touch</Link>
              <Link to="/donate" className="text-sm font-semibold text-dark-blue/70 no-underline hover:text-vermillion-light transition-colors">Donate Now</Link>
            </nav>
          </div>

          {/* Newsletter subscription form */}
          <div className="w-full max-w-md flex flex-col gap-4">
            <div className="text-sm font-bold text-dark-blue tracking-wider uppercase">
              Subscribe
            </div>

            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 rounded-3xl p-6 text-sm font-semibold flex items-center justify-center shadow-sm"
                >
                  Thank you! Your submission has been received!
                </motion.div>
              ) : (
                <motion.form
                  onSubmit={handleSubmit}
                  className="w-full flex flex-col sm:flex-row gap-3 relative"
                  layout
                >
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status === "error") setStatus("idle");
                    }}
                    placeholder="Enter your email"
                    className="flex-1 rounded-full border border-dark-blue/20 bg-pearl/40 backdrop-blur-sm px-6 py-3.5 text-sm text-dark-blue placeholder-dark-blue/50 focus:outline-none focus:border-dark-blue focus:ring-1 focus:ring-dark-blue transition-all"
                  />
                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="rounded-full bg-dark-blue text-pearl hover:bg-blue font-bold px-8 py-3.5 text-sm shadow-sm transition-all duration-300 active:scale-95 disabled:opacity-50"
                  >
                    {status === "loading" ? "Subscribing..." : "Subscribe"}
                  </button>
                </motion.form>
              )}
            </AnimatePresence>

            {status === "error" && (
              <motion.div
                initial={{ opacity: 0, y: 5 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-xs text-red-600 font-semibold"
              >
                Oops! Please enter a valid email address.
              </motion.div>
            )}

            <div className="text-xs font-semibold text-dark-blue/60 leading-relaxed">
              By subscribing you agree with our{" "}
              <a href="#" className="underline hover:text-dark-blue transition-colors">
                Privacy Policy
              </a>
            </div>
          </div>
        </div>

        {/* Big Footer Logo Title */}
        <div ref={ref} className="w-full flex justify-center py-6 select-none pointer-events-none">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1, ease: [0.25, 0.1, 0.25, 1] }}
            className="w-full select-none pointer-events-none"
          >
            <svg viewBox="0 0 1000 120" className="w-full h-auto max-h-24 md:max-h-32 object-contain text-dark-blue/85">
              <text x="50%" y="90" textAnchor="middle" fontSize="100" fontWeight="900" letterSpacing="-0.05em" fill="currentColor">
                CARERIPPLE
              </text>
            </svg>
          </motion.div>
        </div>

        {/* Horizontal Divider Line */}
        <div className="w-full h-[1px] bg-dark-blue/10" />

        {/* Bottom Credits & Legal Links */}
        <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <a
              href="#"
              className="text-sm font-semibold text-dark-blue/60 no-underline hover:text-dark-blue hover:underline transition-all"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="text-sm font-semibold text-dark-blue/60 no-underline hover:text-dark-blue hover:underline transition-all"
            >
              Terms of Service
            </a>
          </div>

          <div className="text-sm font-semibold text-dark-blue/50 text-center sm:text-right">
            © 2026 CareRipple. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}