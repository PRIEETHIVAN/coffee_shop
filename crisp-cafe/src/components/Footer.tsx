"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const footerNav = [
  {
    title: "Explore",
    links: [
      { label: "Our Coffee", href: "#coffee" },
      { label: "Menu", href: "#menu" },
      { label: "The Space", href: "#space" },
      { label: "Brew Blog", href: "#blog" },
    ],
  },
  {
    title: "Visit",
    links: [
      { label: "Find Us", href: "#visit" },
      { label: "Hours", href: "#visit" },
      { label: "Reservations", href: "mailto:hello@crispcafe.in" },
      { label: "Events", href: "#" },
    ],
  },
  {
    title: "Connect",
    links: [
      { label: "Instagram", href: "https://instagram.com" },
      { label: "hello@crispcafe.in", href: "mailto:hello@crispcafe.in" },
      { label: "+91 44 2345 6789", href: "tel:+914423456789" },
      { label: "Careers", href: "#" },
    ],
  },
];

export default function Footer() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <footer className="bg-espresso-dark border-t border-cream/5 pt-20 pb-10 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="grid md:grid-cols-4 gap-12 mb-16"
        >
          {/* Brand */}
          <div>
            <div className="mb-6">
              <p className="text-xs tracking-[0.3em] uppercase text-sand/60 mb-1">
                Nungambakkam, Chennai
              </p>
              <h2
                className="text-3xl font-light text-cream"
                style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
              >
                Crisp Café
              </h2>
            </div>
            <p className="text-cream/40 text-sm font-light leading-relaxed mb-6">
              Specialty coffee, sourced with intention and brewed with care. A
              third-wave café in the heart of Chennai.
            </p>
            {/* Social icons */}
            <div className="flex items-center gap-4">
              {[
                {
                  label: "Instagram",
                  href: "https://instagram.com",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  label: "Twitter",
                  href: "https://twitter.com",
                  icon: (
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                      <path d="M23 3a10.9 10.9 0 0 1-3.14 1.53A4.48 4.48 0 0 0 22.74.88a9 9 0 0 1-2.85 1.1A4.52 4.52 0 0 0 11.6 8.43 12.8 12.8 0 0 1 1.64 3.16a4.52 4.52 0 0 0 1.4 6.03A4.41 4.41 0 0 1 1 8.7v.05a4.52 4.52 0 0 0 3.62 4.43 4.52 4.52 0 0 1-2.04.08 4.52 4.52 0 0 0 4.22 3.14A9.06 9.06 0 0 1 1 19.27a12.77 12.77 0 0 0 6.92 2.03c8.3 0 12.85-6.88 12.85-12.85 0-.2 0-.39-.01-.58A9.17 9.17 0 0 0 23 3z" />
                    </svg>
                  ),
                },
              ].map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-cream/40 hover:text-cream transition-colors"
                  aria-label={social.label}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Nav columns */}
          {footerNav.map((col) => (
            <div key={col.title}>
              <p className="text-xs tracking-[0.3em] uppercase text-sand/50 font-medium mb-5">
                {col.title}
              </p>
              <ul className="space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="text-cream/50 text-sm font-light hover:text-cream transition-colors hover-underline"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </motion.div>

        {/* Divider */}
        <div className="w-full h-px bg-cream/10 mb-8" />

        {/* Bottom bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-cream/25 text-xs font-light">
            © 2026 Crisp Café, Nungambakkam, Chennai. All rights reserved.
          </p>
          <p className="text-cream/25 text-xs font-light">
            Specialty Coffee · Est. 2022 · ☕ Third Wave
          </p>
        </div>
      </div>
    </footer>
  );
}
