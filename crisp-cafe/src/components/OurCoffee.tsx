"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const origins = [
  {
    country: "Ethiopia",
    region: "Yirgacheffe",
    process: "Washed",
    altitude: "1,800–2,200m",
    tasting: ["Blueberry", "Jasmine", "Bergamot"],
    notes:
      "The birthplace of coffee. These highland beans carry a natural brightness that needs no interference — just clean water, the right temperature, and time.",
    color: "bg-sage/10 border-sage/30",
    dot: "bg-sage",
  },
  {
    country: "India",
    region: "Coorg, Karnataka",
    process: "Natural",
    altitude: "900–1,500m",
    tasting: ["Dark Chocolate", "Spice", "Roasted Hazelnut"],
    notes:
      "Grown beneath silver oak canopy in the Western Ghats. These beans are slow-dried in the sun — resulting in a round, full-bodied cup with an unmistakable earthiness.",
    color: "bg-sand/20 border-sand/40",
    dot: "bg-sand",
  },
  {
    country: "Colombia",
    region: "Huila",
    process: "Honey",
    altitude: "1,600–2,000m",
    tasting: ["Caramel", "Red Apple", "Brown Sugar"],
    notes:
      "The southern Colombian highlands deliver coffees with gentle sweetness and elegant structure. Honey-processed to preserve the fruit while keeping clarity in the cup.",
    color: "bg-espresso/5 border-espresso/10",
    dot: "bg-espresso",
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

export default function OurCoffee() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="coffee" className="py-28 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="grid md:grid-cols-2 gap-16 items-start mb-20">
          <FadeIn>
            <p className="text-sage text-xs tracking-[0.4em] uppercase font-medium mb-4">
              Origin Story
            </p>
            <h2
              className="text-5xl md:text-6xl font-light text-espresso leading-tight"
              style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
            >
              Three Regions.{" "}
              <br />
              <em className="italic text-sand">One Standard.</em>
            </h2>
          </FadeIn>

          <FadeIn delay={0.15} className="flex flex-col justify-end md:pt-16">
            <p className="text-espresso/60 text-lg font-light leading-relaxed mb-6">
              We don&apos;t just buy coffee. We build relationships with farmers
              who care about the land they cultivate. Every bean we serve has a
              name, a place, a process — and a reason.
            </p>
            <div className="flex items-center gap-3">
              <div className="w-8 h-px bg-sand" />
              <span className="text-xs text-espresso/40 tracking-widest uppercase">
                Direct Trade · Seasonal Rotation
              </span>
            </div>
          </FadeIn>
        </div>

        {/* Map image */}
        <FadeIn className="mb-20">
          <div className="relative w-full h-72 md:h-96 rounded-2xl overflow-hidden">
            <Image
              src="/images/origin_map.png"
              alt="Coffee origin map showing Ethiopia, Coorg, and Colombia"
              fill
              className="object-cover object-center"
              sizes="(max-width: 768px) 100vw, 1200px"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cream/60 via-transparent" />
          </div>
        </FadeIn>

        {/* Origins cards */}
        <div ref={ref} className="grid md:grid-cols-3 gap-6">
          {origins.map((origin, i) => (
            <motion.div
              key={origin.country}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: i * 0.15,
                ease: [0.22, 1, 0.36, 1],
              }}
              className={`border rounded-2xl p-7 ${origin.color} hover:scale-[1.02] transition-transform duration-300`}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-5">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <span
                      className={`w-2 h-2 rounded-full ${origin.dot}`}
                    />
                    <span className="text-xs tracking-widest uppercase text-espresso/40 font-medium">
                      {origin.process} Process
                    </span>
                  </div>
                  <h3 className="text-2xl font-medium text-espresso">
                    {origin.country}
                  </h3>
                  <p className="text-sm text-espresso/50 font-light">
                    {origin.region}
                  </p>
                </div>
                <span className="text-xs text-espresso/30 font-light mt-1">
                  {origin.altitude}
                </span>
              </div>

              {/* Tasting notes */}
              <div className="flex flex-wrap gap-2 mb-5">
                {origin.tasting.map((note) => (
                  <span
                    key={note}
                    className="badge bg-espresso/8 text-espresso/70 text-[10px]"
                  >
                    {note}
                  </span>
                ))}
              </div>

              {/* Divider */}
              <div className="w-full h-px bg-espresso/10 mb-5" />

              {/* Notes */}
              <p className="text-sm text-espresso/60 font-light leading-relaxed">
                {origin.notes}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Bottom feature image */}
        <FadeIn className="mt-16 grid md:grid-cols-2 gap-6" delay={0.1}>
          <div className="relative h-72 rounded-2xl overflow-hidden">
            <Image
              src="/images/coffee_beans.png"
              alt="Single origin coffee beans"
              fill
              className="object-cover"
              sizes="600px"
            />
          </div>
          <div className="relative h-72 rounded-2xl overflow-hidden">
            <Image
              src="/images/barista_hands.png"
              alt="Barista crafting latte art"
              fill
              className="object-cover"
              sizes="600px"
            />
            <div className="absolute bottom-5 left-5">
              <span className="badge bg-cream/90 text-espresso">
                Handcrafted, Every Cup
              </span>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
