"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Our Coffee", href: "#coffee" },
  { label: "Menu", href: "#menu" },
  { label: "The Space", href: "#space" },
  { label: "Blog", href: "#blog" },
  { label: "Visit", href: "#visit" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-cream/95 backdrop-blur-md border-b border-sand/30 py-4"
            : "bg-transparent py-6"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#" className="flex flex-col leading-none group">
            <span className="text-xs tracking-[0.3em] uppercase text-sand font-medium">
              Nungambakkam
            </span>
            <span
              className="text-xl font-semibold tracking-tight text-espresso group-hover:text-espresso-light transition-colors"
              style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
            >
              Crisp Café
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-light text-espresso/70 hover:text-espresso transition-colors hover-underline"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* CTA */}
          <a
            href="#visit"
            className="hidden md:inline-flex items-center gap-2 text-sm font-medium bg-espresso text-cream px-5 py-2.5 rounded-full hover:bg-espresso-light transition-all duration-300 hover:scale-105"
          >
            Find Us
          </a>

          {/* Mobile burger */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setOpen(!open)}
            className="md:hidden flex flex-col gap-1.5 p-2"
            aria-label="Toggle menu"
          >
            <motion.span
              animate={{ rotate: open ? 45 : 0, y: open ? 8 : 0 }}
              className="block w-6 h-px bg-espresso"
            />
            <motion.span
              animate={{ opacity: open ? 0 : 1 }}
              className="block w-6 h-px bg-espresso"
            />
            <motion.span
              animate={{ rotate: open ? -45 : 0, y: open ? -8 : 0 }}
              className="block w-6 h-px bg-espresso"
            />
          </button>
        </div>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-cream pt-24 px-6 flex flex-col"
          >
            <nav className="flex flex-col gap-6 mt-8">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => setOpen(false)}
                  className="text-3xl font-light text-espresso border-b border-sand/30 pb-4"
                  style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
                >
                  {link.label}
                </motion.a>
              ))}
            </nav>
            <a
              href="#visit"
              onClick={() => setOpen(false)}
              className="mt-8 self-start inline-flex items-center gap-2 text-sm font-medium bg-espresso text-cream px-6 py-3 rounded-full"
            >
              Find Us
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
