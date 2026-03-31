"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef, useState } from "react";

const menuCategories = ["All", "Espresso", "Pour Over", "Cold Brew", "Seasonal"];

const menuItems = [
  {
    name: "Single Origin Espresso",
    category: "Espresso",
    brewMethod: "Espresso · 9 bar extraction",
    origin: "Ethiopia, Yirgacheffe",
    tasting: "Blueberry · Bergamot · Bright Finish",
    price: "₹160",
    description:
      "Clean, precise, no milk needed. Our espresso is pulled at 93°C to preserve the terroir of the bean.",
    image: "/images/latte_art.png",
    tag: "Signature",
  },
  {
    name: "Flat White",
    category: "Espresso",
    brewMethod: "Double ristretto · Microfoam",
    origin: "Colombia, Huila",
    tasting: "Caramel · Smooth · Full Body",
    price: "₹200",
    description:
      "A barista's benchmark drink — 30ml ristretto, 130ml of velvety milk, and nothing else in the way.",
    image: "/images/latte_art.png",
    tag: null,
  },
  {
    name: "V60 Pour Over",
    category: "Pour Over",
    brewMethod: "Hario V60 · Gooseneck · 4 min",
    origin: "India, Coorg",
    tasting: "Chocolate · Hazelnut · Round",
    price: "₹220",
    description:
      "Brewed to order. Our V60 ritual takes 4 minutes — and it&apos;s worth every second. Served with brew notes.",
    image: "/images/pour_over.png",
    tag: "Popular",
  },
  {
    name: "Chemex Batch",
    category: "Pour Over",
    brewMethod: "Chemex · 6-cup · 6 min brew",
    origin: "Ethiopia, Yirgacheffe",
    tasting: "Floral · Tea-like · Clean",
    price: "₹240",
    description:
      "The cleanest cup you&apos;ll ever have. Chemex filters remove oils for a crystal-clear brew that tastes like tea — but better.",
    image: "/images/pour_over.png",
    tag: null,
  },
  {
    name: "Cold Brew Concentrate",
    category: "Cold Brew",
    brewMethod: "18hr steep · Coarsely ground",
    origin: "Colombia, Huila",
    tasting: "Chocolate · Brown Sugar · Silky",
    price: "₹190",
    description:
      "Steeped for 18 hours in cold filtered water. Lower acid, higher sweetness — no ice dilution, ever.",
    image: "/images/cold_brew.png",
    tag: "Low Acid",
  },
  {
    name: "Nitro Cold Brew",
    category: "Cold Brew",
    brewMethod: "Nitrogen-infused · Served cold",
    origin: "Coorg Blend",
    tasting: "Creamy · Dark Chocolate · Velvet",
    price: "₹230",
    description:
      "Nitrogen gives our cold brew a Guinness-like cascade and a naturally creamy mouthfeel — without a drop of milk.",
    image: "/images/cold_brew.png",
    tag: "Dairy Free",
  },
  {
    name: "Honey Cascara",
    category: "Seasonal",
    brewMethod: "Cold brew · Coffee cherry tea",
    origin: "Ethiopia",
    tasting: "Hibiscus · Rose Hip · Honey",
    price: "₹180",
    description:
      "Cascara is brewed from the dried coffee cherry husk — fruity, floral, and a drink that most cafés never serve.",
    image: "/images/hero_coffee.png",
    tag: "Limited",
  },
  {
    name: "Reserve Siphon",
    category: "Seasonal",
    brewMethod: "Siphon · Theatrical brew",
    origin: "Rotating Single Origin",
    tasting: "Evolving · Complex · Clean",
    price: "₹320",
    description:
      "Our weekly special brewed on a siphon — a vacuum pot method that delivers one of the cleanest cups science can produce.",
    image: "/images/pour_over.png",
    tag: "Weekly",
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
  const inView = useInView(ref, { once: true, margin: "-60px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("All");
  const filtered =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section id="menu" className="py-28 px-6 bg-espresso grain-overlay">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <FadeIn className="text-center mb-16">
          <p className="text-sand text-xs tracking-[0.4em] uppercase font-medium mb-4">
            The Menu
          </p>
          <h2
            className="text-5xl md:text-6xl font-light text-cream leading-tight mb-6"
            style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
          >
            Everything We Brew,{" "}
            <em className="italic text-sand-light">We Believe In</em>
          </h2>
          <p className="text-cream/50 text-lg max-w-xl mx-auto font-light">
            No house blends. No artificial syrups. Every item on our menu tells
            you exactly where it came from and how it was made.
          </p>
        </FadeIn>

        {/* Category filter */}
        <FadeIn delay={0.1} className="flex flex-wrap gap-3 justify-center mb-14">
          {menuCategories.map((cat) => (
            <button
              key={cat}
              id={`menu-filter-${cat.toLowerCase().replace(" ", "-")}`}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-cream text-espresso"
                  : "border border-cream/20 text-cream/60 hover:border-cream/50 hover:text-cream"
              }`}
            >
              {cat}
            </button>
          ))}
        </FadeIn>

        {/* Menu grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((item, i) => (
            <motion.div
              key={item.name}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-espresso-light/50 border border-cream/10 rounded-2xl overflow-hidden group hover:border-sand/40 transition-all duration-300 hover:scale-[1.02]"
            >
              {/* Image */}
              <div className="relative h-44 overflow-hidden">
                <Image
                  src={item.image}
                  alt={item.name}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso-light/80 via-transparent" />
                {item.tag && (
                  <span className="absolute top-3 right-3 badge bg-sand text-espresso text-[10px]">
                    {item.tag}
                  </span>
                )}
              </div>

              {/* Content */}
              <div className="p-5">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-cream font-medium text-base leading-tight">
                    {item.name}
                  </h3>
                  <span className="text-sand font-medium text-sm ml-3 flex-shrink-0">
                    {item.price}
                  </span>
                </div>

                <span className="text-sand/70 text-xs tracking-widest uppercase font-light block mb-3">
                  {item.brewMethod}
                </span>

                <div className="flex flex-wrap gap-1.5 mb-3">
                  {item.tasting.split(" · ").map((note) => (
                    <span
                      key={note}
                      className="badge bg-cream/8 text-cream/60 text-[10px] border border-cream/10"
                    >
                      {note}
                    </span>
                  ))}
                </div>

                <div className="w-full h-px bg-cream/10 mb-3" />

                <p className="text-cream/40 text-xs font-light leading-relaxed">
                  {item.description.replace(/&apos;/g, "'")}
                </p>

                <p className="text-sand/50 text-[10px] tracking-widest uppercase mt-3">
                  {item.origin}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom note */}
        <FadeIn delay={0.2} className="text-center mt-16">
          <p className="text-cream/30 text-sm font-light">
            All prices inclusive of taxes. Menu rotates with season and harvest.
          </p>
        </FadeIn>
      </div>
    </section>
  );
}
