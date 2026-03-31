"use client";

import { motion, useInView, useScroll, useTransform } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const features = [
  {
    label: "Natural Light",
    desc: "South-facing windows flood the space with morning warmth.",
  },
  {
    label: "Quiet Corners",
    desc: "Designed for slow mornings, long reads, and focused work.",
  },
  {
    label: "Zero Music",
    desc: "We keep it ambient - the sound of the grinder is music enough.",
  },
  {
    label: "Dog Friendly",
    desc: "The patio is always open to your four-legged companions.",
  },
];

function FadeIn({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function TheSpace() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);

  return (
    <section id="space" ref={sectionRef} className="py-28 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Label */}
        <FadeIn className="mb-6">
          <p className="text-sage text-xs tracking-[0.4em] uppercase font-medium">
            The Space
          </p>
        </FadeIn>

        {/* Heading + Intro */}
        <div className="grid md:grid-cols-2 gap-16 items-end mb-16">
          <FadeIn>
            <h2
              className="text-5xl md:text-6xl font-light text-espresso leading-tight"
              style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
            >
              A Place to{" "}
              <em className="italic text-sage">Slow Down</em>
            </h2>
          </FadeIn>
          <FadeIn delay={0.15}>
            <p className="text-espresso/60 text-lg font-light leading-relaxed">
              In a city that never stops, we built a room that makes you want to.
              Crisp Cafe is designed around one idea: that a good cup of coffee
              deserves unhurried attention - and so do you.
            </p>
          </FadeIn>
        </div>

        {/* Hero image - parallax */}
        <FadeIn className="mb-8">
          <div className="relative w-full h-[60vh] md:h-[75vh] rounded-2xl overflow-hidden">
            <motion.div style={{ y: imageY }} className="absolute inset-0">
              <Image
                src="/images/cafe_space.png"
                alt="Interior of Crisp Cafe, Nungambakkam"
                fill
                className="object-cover object-center scale-110"
                sizes="100vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-espresso/30" />

            {/* Overlay quote */}
            <div className="absolute bottom-8 left-8 right-8">
              <p
                className="text-cream text-2xl md:text-4xl font-light italic max-w-lg"
                style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
              >
                &quot;Designed for the long sit, the slow sip.&quot;
              </p>
            </div>
          </div>
        </FadeIn>

        {/* Side by side images */}
        <div className="grid md:grid-cols-3 gap-5 mb-16">
          <FadeIn delay={0.05} className="md:col-span-2">
            <div className="relative h-72 rounded-2xl overflow-hidden">
              <Image
                src="/images/barista_hands.png"
                alt="Barista at work inside Crisp Cafe"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 800px"
              />
            </div>
          </FadeIn>
          <FadeIn delay={0.12}>
            <div className="relative h-72 rounded-2xl overflow-hidden bg-sage/10 border border-sage/20 flex flex-col justify-end p-6">
              <p className="text-xs tracking-widest uppercase text-sage font-medium mb-2">
                Since 2022
              </p>
              <p
                className="text-espresso text-3xl font-light"
                style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
              >
                400+ Cups Brewed Daily
              </p>
              <div className="w-8 h-px bg-sage mt-4" />
            </div>
          </FadeIn>
        </div>

        {/* Features grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((f, i) => (
            <FadeIn key={f.label} delay={i * 0.08}>
              <div className="border border-espresso/10 rounded-2xl p-6 hover:border-sage/40 hover:bg-sage/5 transition-all duration-300">
                <div className="w-6 h-px bg-sage mb-4" />
                <h3 className="text-espresso font-medium mb-2">{f.label}</h3>
                <p className="text-espresso/50 text-sm font-light leading-relaxed">
                  {f.desc}
                </p>
              </div>
            </FadeIn>
          ))}
        </div>

        {/* Counter image + stats */}
        <FadeIn delay={0.1} className="mt-16">
          <div className="relative w-full h-72 md:h-96 rounded-2xl overflow-hidden">
            <Image
              src="/images/latte_art.png"
              alt="Barista counter view at Crisp Cafe"
              fill
              className="object-cover"
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-espresso/50" />
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="flex gap-16 md:gap-32 text-center">
                {[
                  { num: "12+", label: "Origins Sourced" },
                  { num: "3", label: "Brew Methods Daily" },
                  { num: "0", label: "Artificial Syrups" },
                ].map((stat) => (
                  <div key={stat.label}>
                    <p
                      className="text-5xl md:text-7xl font-light text-cream mb-1"
                      style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
                    >
                      {stat.num}
                    </p>
                    <p className="text-cream/50 text-xs tracking-widest uppercase">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
