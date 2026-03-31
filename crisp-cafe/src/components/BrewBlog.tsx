"use client";

import { motion, useInView } from "framer-motion";
import Image from "next/image";
import { useRef } from "react";

const posts = [
  {
    id: "single-origin",
    category: "Coffee Education",
    title: "What Makes a Single Origin Special?",
    excerpt:
      "When a coffee is labelled 'single origin', it means every bean in your cup came from one farm, one co-operative, or one specific region. But the real reason it matters is traceability - and what that means for flavour.",
    readTime: "5 min read",
    date: "March 2026",
    image: "/images/blog_single_origin.png",
    tag: "Deep Dive",
  },
  {
    id: "no-syrups",
    category: "Our Philosophy",
    title: "Why We Don't Use Flavoured Syrups",
    excerpt:
      "Vanilla. Hazelnut. Caramel. These are the words that end up in coffee orders when the coffee itself doesn't deliver. We think that's the problem worth solving - not masking it.",
    readTime: "4 min read",
    date: "February 2026",
    image: "/images/blog_syrup.png",
    tag: "Opinion",
  },
  {
    id: "home-brew",
    category: "Brew Guides",
    title: "A Morning Ritual Worth Waking Up For",
    excerpt:
      "You don't need a Rs. 60,000 espresso machine to make excellent coffee at home. A good grinder, filtered water, and the right method will outperform most cafe chains without breaking the bank.",
    readTime: "7 min read",
    date: "January 2026",
    image: "/images/blog_brewing.png",
    tag: "Brew Guide",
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
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export default function BrewBlog() {
  return (
    <section id="blog" className="py-28 px-6 bg-sand/20">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <FadeIn>
            <p className="text-espresso/40 text-xs tracking-[0.4em] uppercase font-medium mb-4">
              Brew Blog
            </p>
            <h2
              className="text-5xl md:text-6xl font-light text-espresso leading-tight"
              style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
            >
              We Write About{" "}
              <em className="italic text-sage">Coffee Too</em>
            </h2>
          </FadeIn>
          <FadeIn delay={0.1}>
            <a
              href="#"
              className="inline-flex items-center gap-2 text-sm text-espresso/60 hover:text-espresso transition-colors hover-underline"
            >
              All Articles -&gt;
            </a>
          </FadeIn>
        </div>

        {/* Posts */}
        <div className="grid md:grid-cols-3 gap-7">
          {posts.map((post, i) => (
            <FadeIn key={post.id} delay={i * 0.12}>
              <article
                id={`blog-post-${post.id}`}
                className="group cursor-pointer"
              >
                {/* Image */}
                <div className="relative h-60 rounded-2xl overflow-hidden mb-5">
                  <Image
                    src={post.image}
                    alt={post.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-700"
                    sizes="(max-width: 768px) 100vw, 400px"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-espresso/40 via-transparent" />
                  <span className="absolute top-4 left-4 badge bg-cream/90 text-espresso text-[10px]">
                    {post.tag}
                  </span>
                </div>

                {/* Meta */}
                <div className="flex items-center gap-3 mb-3">
                  <span className="text-sage text-xs tracking-widest uppercase font-medium">
                    {post.category}
                  </span>
                  <span className="text-espresso/20">&middot;</span>
                  <span className="text-espresso/40 text-xs">{post.date}</span>
                  <span className="text-espresso/20">&middot;</span>
                  <span className="text-espresso/40 text-xs">{post.readTime}</span>
                </div>

                {/* Title */}
                <h3
                  className="text-xl font-medium text-espresso mb-3 leading-snug group-hover:text-espresso-light transition-colors"
                >
                  {post.title}
                </h3>

                {/* Excerpt */}
                <p className="text-espresso/55 text-sm font-light leading-relaxed mb-4">
                  {post.excerpt}
                </p>

                {/* Read more */}
                <div className="flex items-center gap-2 text-sm text-sage font-medium group-hover:gap-3 transition-all">
                  <span>Read More</span>
                  <span>-&gt;</span>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* Newsletter teaser */}
        <FadeIn delay={0.1} className="mt-20">
          <div className="bg-espresso rounded-2xl p-10 md:p-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
            <div>
              <p className="text-sand text-xs tracking-[0.3em] uppercase font-medium mb-3">
                The Crisp Newsletter
              </p>
              <h3
                className="text-3xl md:text-4xl font-light text-cream"
                style={{ fontFamily: "DM Serif Display, Georgia, serif" }}
              >
                Coffee Opinions,{" "}
                <em className="italic text-sand-light">Monthly</em>
              </h3>
              <p className="text-cream/50 text-sm font-light mt-2 max-w-md">
                Where the beans came from, what&apos;s brewing next, and why we
                think most coffee trends are overrated.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3 flex-shrink-0">
              <input
                id="newsletter-email"
                type="email"
                placeholder="your@email.com"
                className="bg-cream/10 border border-cream/20 text-cream placeholder-cream/30 px-5 py-3 rounded-full text-sm focus:outline-none focus:border-sand/60 w-64"
              />
              <button
                id="newsletter-subscribe"
                className="bg-sand text-espresso px-6 py-3 rounded-full text-sm font-medium hover:bg-sand-light transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
