"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ease-in-out ${
          scrolled
            ? "bg-black/40 backdrop-blur-md py-4 border-b border-white/10"
            : "bg-transparent py-6"
        }`}
      >
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          <Link href="/" className="text-white text-2xl tracking-[0.2em] font-light z-50">
            AURA<span className="text-primary-500 font-medium">.</span>
          </Link>

          <div className="hidden md:flex gap-8 items-center">
            {["Home", "Projects", "Studio", "Journal"].map((item) => (
              <Link
                key={item}
                href="#"
                className="text-sm uppercase tracking-widest text-white/80 hover:text-white transition-colors"
              >
                {item}
              </Link>
            ))}
            <button className="px-6 py-2 border border-white/30 text-white rounded-sm hover:bg-white hover:text-black transition-all duration-300 text-sm tracking-widest uppercase">
              Contact
            </button>
          </div>

          <button
            className="md:hidden text-white z-50 focus:outline-none"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: "-100%" }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: "-100%" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 bg-black/95 z-40 flex flex-col items-center justify-center gap-8"
          >
            {["Home", "Projects", "Studio", "Journal", "Contact"].map((item) => (
              <Link
                key={item}
                href="#"
                onClick={() => setMobileMenuOpen(false)}
                className="text-3xl font-light tracking-widest text-white hover:text-primary-500 transition-colors"
              >
                {item}
              </Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
