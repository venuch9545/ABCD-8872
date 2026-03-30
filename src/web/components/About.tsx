import { useRef } from "react";
import { motion, useInView } from "motion/react";

const stats = [
  { value: "10+", label: "Premium Granites" },
  { value: "Global", label: "Vietnam, UAE, US, UK & More" },
  { value: "0%", label: "Cracks & Variation" },
  { value: "100%", label: "Quality Assured" },
];

export function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="py-24 lg:py-36 bg-white" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-16 lg:mb-24"
        >
          <span className="text-[12px] tracking-[0.2em] uppercase text-muted-foreground font-semibold">01</span>
          <div className="w-12 h-[1px] bg-border" />
          <span className="text-[12px] tracking-[0.2em] uppercase text-muted-foreground font-medium">About Us</span>
        </motion.div>

        <div className="grid lg:grid-cols-12 gap-12 lg:gap-20">
          {/* Left - Big headline */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-5"
          >
            <h2 className="text-[clamp(2rem,4vw,3.5rem)] font-black leading-[1] tracking-[-0.02em] uppercase text-foreground">
              Rooted In
              <br />
              Granite,
              <br />
              <span className="text-stone-gold">Built To Export</span>
            </h2>
          </motion.div>

          {/* Right - Description */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="lg:col-span-7"
          >
            <p className="text-[16px] lg:text-[18px] leading-[1.8] text-muted-foreground font-light mb-8">
              I'm <strong className="text-foreground font-semibold">Venu Challa</strong>, founder of{" "}
              <strong className="text-foreground font-semibold">South Stone Exports</strong>. My family has been
              involved in granite manufacturing for generations. After spending 5 years as a Quality Inspection
              Manager at a leading granite export company, I chose to carve my own path — focusing on exporting
              the finest natural granite to international markets.
            </p>
            <p className="text-[15px] leading-[1.8] text-muted-foreground font-light mb-8">
              We source our granite directly from quarries across{" "}
              <strong className="text-foreground font-semibold">Andhra Pradesh, Bengaluru, and Rajasthan</strong>{" "}
              — where my father has long-standing connections with established quarry owners. This helps us maintain
              both quality and traceability. At South Stone Exports, we specialize in a variety of finishes including{" "}
              <strong className="text-foreground font-semibold">
                Mirror Polish, Flaming, Honed, Lapotra, Leather
              </strong>{" "}
              and more. All our natural granite has zero percent cracks, lines, and variation — because we serve
              customers and premium markets that accept nothing less.
            </p>
            <p className="text-[15px] leading-[1.8] text-muted-foreground font-light mb-8">
              While we've been successful supplying granite in the domestic market through local dealers, we are
              now exporting globally and looking to build long-term partnerships with importers who value{" "}
              <strong className="text-foreground font-semibold">purity, transparency, and quality</strong>. We're
              committed to delivering authentic Indian granite with full export documentation and competitive pricing.
            </p>
            <div className="flex flex-wrap gap-3">
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-[11px] tracking-[0.1em] uppercase font-semibold text-foreground">
                <svg className="w-3.5 h-3.5 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                GST Certified
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-[11px] tracking-[0.1em] uppercase font-semibold text-foreground">
                <svg className="w-3.5 h-3.5 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                IEC Certified
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-[11px] tracking-[0.1em] uppercase font-semibold text-foreground">
                <svg className="w-3.5 h-3.5 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Direct Quarry Access
              </span>
              <span className="inline-flex items-center gap-2 px-4 py-2 bg-secondary text-[11px] tracking-[0.1em] uppercase font-semibold text-foreground">
                <svg className="w-3.5 h-3.5 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
                Zero Cracks Guaranteed
              </span>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-20 lg:mt-28 grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x divide-border border-t border-border pt-10"
        >
          {stats.map((stat) => (
            <div key={stat.label} className="lg:px-10 first:lg:pl-0 last:lg:pr-0">
              <div className="text-[clamp(1.8rem,3.5vw,3rem)] font-black tracking-[-0.02em] text-foreground">
                {stat.value}
              </div>
              <div className="text-[11px] tracking-[0.15em] uppercase text-muted-foreground font-medium mt-1">
                {stat.label}
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
