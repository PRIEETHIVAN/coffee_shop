"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden grain-overlay"
      style={{ backgroundColor: "#F9F5F0" }}
    >
      {/* Parallax background image */}
      <motion.div
        style={{ y }}
        className="absolute inset-0 z-0"
      >
        <Image
          src="/images/hero_coffee.png"
          alt="Overhead espresso shot at Crisp Café"
          fill
          className="object-cover object-center"
          priority
          sizes="100vw"
        />
        {/* Overlay */}
        <div className="absolute inset-0 bg-espresso/30" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-espresso/60" />
      </motion.div>

      {/* Content */}
      <motion.div
        style={{ opacity }}
        className="relative z-10 text-center px-6 max-w-4xl mx-auto"
      >
        {/* Eyebrow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-8"
        >
          <div className="w-12 h-px bg-sand" />
          <span className="text-sand text-xs tracking-[0.4em] uppercase font-medium">
            Est. 2022 · Nungambakkam
          </span>
          <div className="w-12 h-px bg-sand" />
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="text-5xl md:text-7xl lg:text-8xl font-light text-cream leading-[1.1] tracking-tight mb-6"
          style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
        >
          Coffee, Sourced{" "}
          <em className="italic font-normal text-sand-light">Right.</em>
          <br />
          <span className="text-cream">Brewed Right.</span>
        </motion.h1>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.7 }}
          className="text-cream/70 text-lg md:text-xl font-light max-w-xl mx-auto mb-12 leading-relaxed"
        >
          We trace every cup back to its farm — then brew it the way the bean
          deserves. No shortcuts, no compromises.
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.9 }}
          className="flex items-center justify-center gap-4 flex-wrap"
        >
          <a
            href="#menu"
            id="hero-view-menu"
            className="inline-flex items-center gap-2 bg-cream text-espresso px-8 py-3.5 rounded-full text-sm font-medium hover:bg-sand-light transition-all duration-300 hover:scale-105"
          >
            Explore the Menu
          </a>
          <a
            href="#coffee"
            id="hero-our-story"
            className="inline-flex items-center gap-2 border border-cream/40 text-cream px-8 py-3.5 rounded-full text-sm font-medium hover:border-cream/80 hover:bg-cream/10 transition-all duration-300"
          >
            Our Story
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2"
      >
        <span className="text-cream/50 text-xs tracking-[0.3em] uppercase">
          Scroll
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          className="w-px h-8 bg-gradient-to-b from-cream/50 to-transparent"
        />
      </motion.div>

      {/* Bottom info strip */}
      <div className="absolute bottom-0 left-0 right-0 z-10 hidden md:flex justify-between items-end px-10 pb-6">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-cream/40 text-xs tracking-widest uppercase"
        >
          Single Origin · Specialty Grade
        </motion.p>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          className="text-cream/40 text-xs tracking-widest uppercase"
        >
          Open Daily · 8am – 10pm
        </motion.p>
      </div>
    </section>
  );
}
