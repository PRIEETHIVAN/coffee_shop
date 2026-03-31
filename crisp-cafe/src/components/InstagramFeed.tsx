"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const posts = [
  {
    id: "insta-1",
    src: "/images/insta_1.png",
    caption: "Morning pull ☕ — Ethiopia Yirgacheffe Washed. Notes of blueberry and bergamot.",
    likes: 412,
  },
  {
    id: "insta-2",
    src: "/images/insta_2.png",
    caption: "Slow Sundays at Crisp. The only rush here is the espresso.",
    likes: 387,
  },
  {
    id: "insta-3",
    src: "/images/insta_3.png",
    caption: "Red cherries on the branch. This is what your filter coffee looked like before it was coffee.",
    likes: 529,
  },
  {
    id: "insta-4",
    src: "/images/insta_4.png",
    caption: "18.5g in. Every. Single. Time. Precision is not obsession — it's respect for the bean.",
    likes: 634,
  },
  {
    id: "insta-5",
    src: "/images/insta_5.png",
    caption: "The tulip takes 12 seconds, but the ritual began on a farm in Huila.",
    likes: 458,
  },
  {
    id: "insta-6",
    src: "/images/insta_6.png",
    caption: "Everything you need. Nothing you don't. Our V60 corner at Crisp.",
    likes: 391,
  },
];

export default function InstagramFeed() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section className="py-20 px-6 bg-espresso">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
        >
          <div>
            <p className="text-sand text-xs tracking-[0.4em] uppercase font-medium mb-2">
              Instagram
            </p>
            <h2
              className="text-4xl md:text-5xl font-light text-cream"
              style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
            >
              @crispcafe.in
            </h2>
          </div>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
            id="instagram-follow-link"
            className="inline-flex items-center gap-2 border border-cream/20 text-cream/70 px-6 py-2.5 rounded-full text-sm hover:border-cream/50 hover:text-cream transition-all"
          >
            Follow Us
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
            </svg>
          </a>
        </motion.div>

        {/* Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
          {posts.map((post, i) => (
            <motion.div
              key={post.id}
              id={post.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative aspect-square rounded-xl overflow-hidden cursor-pointer"
            >
              <Image
                src={post.src}
                alt={post.caption}
                fill
                className="object-cover group-hover:scale-110 transition-transform duration-700"
                sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 16vw"
              />
              {/* Hover overlay */}
              <div className="absolute inset-0 bg-espresso/70 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-between p-3">
                <div className="flex items-center gap-1 text-cream/80 text-xs">
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
                  </svg>
                  {post.likes}
                </div>
                <p className="text-cream/80 text-[10px] leading-snug line-clamp-3">
                  {post.caption}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
