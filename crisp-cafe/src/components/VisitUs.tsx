"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const hours = [
  { day: "Monday – Friday", time: "08:00 AM – 10:00 PM" },
  { day: "Saturday", time: "07:30 AM – 11:00 PM" },
  { day: "Sunday", time: "07:30 AM – 09:00 PM" },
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
  const inView = useInView(ref, { once: true, margin: "-60px" });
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

export default function VisitUs() {
  return (
    <section id="visit" className="py-28 px-6 bg-cream">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <FadeIn className="mb-16">
          <p className="text-sage text-xs tracking-[0.4em] uppercase font-medium mb-4">
            Visit Us
          </p>
          <h2
            className="text-5xl md:text-6xl font-light text-espresso leading-tight"
            style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
          >
            Find Us in{" "}
            <em className="italic text-sage">Nungambakkam</em>
          </h2>
        </FadeIn>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Left: Info */}
          <FadeIn className="space-y-10">
            {/* Address */}
            <div>
              <div className="flex items-center gap-3 mb-3">
                <div className="w-6 h-px bg-sage" />
                <span className="text-xs tracking-widest uppercase text-sage font-medium">
                  Address
                </span>
              </div>
              <p className="text-espresso text-lg font-light leading-relaxed">
                14A, 2nd Floor, Khader Nawaz Khan Road
                <br />
                Nungambakkam, Chennai – 600 006
                <br />
                Tamil Nadu, India
              </p>
              <a
                href="https://maps.google.com"
                target="_blank"
                rel="noopener noreferrer"
                id="get-directions-link"
                className="inline-flex items-center gap-2 mt-4 text-sm text-sage hover-underline hover:text-sage-dark transition-colors"
              >
                Get Directions →
              </a>
            </div>

            {/* Hours */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-sand" />
                <span className="text-xs tracking-widest uppercase text-espresso/40 font-medium">
                  Hours
                </span>
              </div>
              <div className="space-y-4">
                {hours.map((h) => (
                  <div
                    key={h.day}
                    className="flex justify-between items-center border-b border-espresso/8 pb-4"
                  >
                    <span className="text-espresso font-light">{h.day}</span>
                    <span className="text-espresso/60 text-sm">{h.time}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Contact */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="w-6 h-px bg-sand" />
                <span className="text-xs tracking-widest uppercase text-espresso/40 font-medium">
                  Contact
                </span>
              </div>
              <div className="space-y-2">
                <a
                  href="tel:+914423456789"
                  className="block text-espresso/70 hover:text-espresso transition-colors text-sm font-light"
                >
                  +91 44 2345 6789
                </a>
                <a
                  href="mailto:hello@crispcafe.in"
                  className="block text-espresso/70 hover:text-espresso transition-colors text-sm font-light"
                >
                  hello@crispcafe.in
                </a>
              </div>
            </div>

            {/* Transport */}
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  icon: "🚇",
                  title: "Metro",
                  desc: "Nungambakkam station, 5 min walk",
                },
                {
                  icon: "🚗",
                  title: "Parking",
                  desc: "Street parking on KNK Road",
                },
                {
                  icon: "🛺",
                  title: "Auto",
                  desc: "Ask for 'KNK Road, Nungambakkam'",
                },
                {
                  icon: "🚲",
                  title: "Cycling",
                  desc: "Cycle stand available at entrance",
                },
              ].map((t) => (
                <div
                  key={t.title}
                  className="bg-sand/15 rounded-xl p-4 border border-sand/20"
                >
                  <div className="text-xl mb-1">{t.icon}</div>
                  <p className="text-espresso text-sm font-medium mb-0.5">
                    {t.title}
                  </p>
                  <p className="text-espresso/50 text-xs font-light">
                    {t.desc}
                  </p>
                </div>
              ))}
            </div>
          </FadeIn>

          {/* Right: Map */}
          <FadeIn delay={0.15} className="h-[500px] lg:h-auto">
            <div className="w-full h-full min-h-[400px] rounded-2xl overflow-hidden border border-espresso/10 shadow-sm">
              <iframe
                id="google-maps-embed"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3886.5892!2d80.2419!3d13.0592!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a526613660e4bed%3A0x75a42c5dc9b37cf5!2sNungambakkam%2C%20Chennai%2C%20Tamil%20Nadu!5e0!3m2!1sen!2sin!4v1712000000000"
                width="100%"
                height="100%"
                style={{ border: 0, minHeight: "400px" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Crisp Café location on Google Maps"
              />
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
