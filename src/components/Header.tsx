import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import Logo from "./Logo";

const navLinks = [
  { label: "Our mission", href: "/#mission" },
  { label: "Empower", href: "/#empower" },
  { label: "The team", href: "/#team" },
  { label: "Showcase", href: "/showcase" },
  { label: "About", href: "/about" },
  { label: "Impact", href: "/impact" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 w-full z-50 h-[4.5rem] transition-all duration-300 ${
        scrolled ? "bg-pearl/90 backdrop-blur-md shadow-sm border-b border-dark-blue/5" : "bg-pearl border-b border-transparent"
      }`}
    >
      <div className="w-full h-full max-w-[120rem] mx-auto px-6 md:px-12 flex items-center justify-between">
        <Link to="/" className="navbar_logo-link no-underline flex items-center gap-3">
          <Logo size={36} />
          <div className="text-[1.5rem] font-black tracking-tight text-dark-blue hover:opacity-85 transition-opacity">
            CareRipple
          </div>
        </Link>

        {/* Desktop Menu */}
        <nav className="hidden md:flex items-center gap-10">
          <div className="flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                to={link.href}
                className="text-sm font-semibold text-dark-blue no-underline hover:text-vermillion-light transition-colors py-1"
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="navbar_menu-buttons">
            <Link
              data-wf--button--variant="full-red"
              to="/donate"
              className="btn px-6 py-2 text-sm"
            >
              <div>Donate</div>
            </Link>
          </div>
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden flex flex-col gap-1.5 p-2 focus:outline-none relative z-50"
          onClick={() => setOpen(!open)}
          aria-label="Toggle navigation"
        >
          <span
            className={`block h-[2px] w-6 bg-dark-blue transition-transform duration-300 origin-center ${
              open ? "rotate-45 translate-y-[5px]" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-dark-blue transition-opacity duration-300 ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block h-[2px] w-6 bg-dark-blue transition-transform duration-300 origin-center ${
              open ? "-rotate-45 -translate-y-[5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3, ease: [0.25, 1, 0.5, 1] }}
            className="absolute top-[4.5rem] left-0 w-full bg-pearl border-b border-neutral-200 shadow-lg md:hidden z-40"
          >
            <nav className="flex flex-col px-8 py-8 gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.label}
                  to={link.href}
                  onClick={() => setOpen(false)}
                  className="text-base font-semibold text-dark-blue no-underline py-1 border-b border-dark-blue/5 hover:text-vermillion-light transition-colors"
                >
                  {link.label}
                </Link>
              ))}
              <Link
                data-wf--button--variant="full-red"
                to="/donate"
                onClick={() => setOpen(false)}
                className="btn w-full py-3"
              >
                <div>Donate</div>
              </Link>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
