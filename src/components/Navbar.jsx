import { motion, AnimatePresence } from "framer-motion";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Features", id: "features" },
  { name: "Dashboard", id: "dashboard" },
  { name: "Pricing", id: "pricing" },
  { name: "Testimonials", id: "testimonials" },
];

const scrollTo = (id) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.header
      initial={{ y: -40, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.7 }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
        isScrolled
          ? "backdrop-blur-xl bg-[#0E0E10]/80 border-b border-white/5"
          : "bg-transparent border-b border-transparent"
      }`}
    >
      <div className="container-custom">
        <div className="h-24 flex items-center justify-between">

          {/* LEFT */}
          <a
            href="#"
            className="flex items-center gap-3"
          >
            <div className="w-11 h-11 rounded-2xl bg-primary flex items-center justify-center text-white text-lg font-bold shadow-lg">
              ✓
            </div>

            <h1 className="text-white text-[28px] font-semibold tracking-tight">
              Launchkit
            </h1>
          </a>

          {/* CENTER */}
          <nav className="hidden lg:flex items-center gap-10">
            {navLinks.map((item, index) => (
              <button
                key={index}
                onClick={() => scrollTo(item.id)}
                className="text-[15px] text-white/55 hover:text-white transition-all duration-300 font-medium"
              >
                {item.name}
              </button>
            ))}
          </nav>

          {/* RIGHT */}
          <div className="hidden lg:flex items-center gap-6">
            <button 
              onClick={() => scrollTo("cta")}
              className="text-white/60 hover:text-white text-[15px] font-medium transition-all"
            >
              Sign in
            </button>

            <motion.button
              onClick={() => scrollTo("pricing")}
              whileHover={{
                scale: 1.04,
                y: -2,
              }}
              whileTap={{
                scale: 0.98,
              }}
              className="px-7 py-3 rounded-2xl bg-primary text-white font-semibold text-[15px] shadow-[0_10px_30px_rgba(249,115,22,0.18)]"
            >
              Get Started
            </motion.button>
          </div>

          {/* MOBILE MENU TOGGLE */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-white/80 p-2"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {isMobileMenuOpen ? (
                  <path d="M18 6L6 18M6 6l12 12" />
                ) : (
                  <path d="M3 12h18M3 6h18M3 18h18" />
                )}
              </svg>
            </button>
          </div>

        </div>
      </div>

      {/* MOBILE MENU */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#0E0E10] border-b border-white/5 overflow-hidden"
          >
            <div className="container-custom py-6 flex flex-col gap-4">
              {navLinks.map((item, index) => (
                <button
                  key={index}
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    scrollTo(item.id);
                  }}
                  className="text-left text-lg text-white/70 hover:text-white font-medium"
                >
                  {item.name}
                </button>
              ))}
              <div className="h-[1px] w-full bg-white/10 my-2" />
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollTo("cta");
                }}
                className="text-left text-lg text-white/70 hover:text-white font-medium"
              >
                Sign in
              </button>
              <button 
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  scrollTo("pricing");
                }}
                className="bg-primary text-white font-semibold py-3 rounded-xl mt-2 shadow-[0_10px_30px_rgba(249,115,22,0.18)]"
              >
                Get Started
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}