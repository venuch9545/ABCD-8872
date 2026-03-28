import { useRef } from "react";
import { motion, useInView } from "motion/react";

const certCards = [
  {
    title: "IEC Certificate",
    subtitle: "Importer-Exporter Code",
    description: "Authorized by DGFT for international granite export operations. IEC: CNNPC5978H.",
    image: "/certificates/iec-certificate.jpg",
    link: "/certificate/iec",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 9.749c0 .413-.028.82-.082 1.22M4.156 7.582C3.374 8.845 2.943 10.198 2.943 11.5c0 .413.028.82.082 1.22" />
      </svg>
    ),
  },
  {
    title: "GST Certificate",
    subtitle: "Goods & Services Tax",
    description: "Registered under India's GST regime for transparent and compliant domestic and export transactions.",
    image: "/certificates/gst-certificate.jpg",
    link: "/certificate/gst",
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  },
  {
    title: "Quality Assurance",
    subtitle: "Rigorous Inspection",
    description: "Every slab undergoes multi-point quality inspection — surface finish, thickness uniformity, color consistency, and structural integrity.",
    image: null,
    link: null,
    icon: (
      <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
      </svg>
    ),
  },
];

export function Certifications() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="certifications" className="py-24 lg:py-36 bg-white" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-[12px] tracking-[0.2em] uppercase text-muted-foreground font-semibold">03</span>
          <div className="w-12 h-[1px] bg-border" />
          <span className="text-[12px] tracking-[0.2em] uppercase text-muted-foreground font-medium">Certifications</span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-[clamp(2rem,4.5vw,4rem)] font-black leading-[0.95] tracking-[-0.03em] uppercase text-foreground max-w-3xl mb-16 lg:mb-24"
        >
          Certified &<br />
          <span className="text-stone-gold">Compliant</span> Exports
        </motion.h2>

        {/* Certificate Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-10">
          {certCards.map((cert, i) => {
            const CardWrapper = cert.link ? "a" : "div";
            const linkProps = cert.link ? { href: cert.link } : {};

            return (
              <motion.div
                key={cert.title}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.3 + i * 0.15 }}
              >
                <CardWrapper
                  {...linkProps}
                  className={`group block border border-border h-full hover:border-foreground transition-colors duration-500 ${cert.link ? "cursor-pointer" : ""}`}
                >
                  {/* Certificate Image Preview */}
                  {cert.image && (
                    <div className="relative overflow-hidden bg-[#FAFAFA] aspect-[4/3] border-b border-border">
                      <img
                        src={cert.image}
                        alt={cert.title}
                        className="w-full h-full object-contain p-4 transition-transform duration-500 group-hover:scale-105"
                      />
                      {/* Click overlay */}
                      {cert.link && (
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/40 transition-all duration-500 flex items-center justify-center">
                          <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center gap-2 bg-white px-5 py-3 text-[11px] tracking-[0.15em] uppercase font-bold text-foreground">
                            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                              <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" />
                              <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                            </svg>
                            View Certificate
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Card Content */}
                  <div className="p-8 lg:p-10">
                    <div className="text-stone-gold mb-5">{cert.icon}</div>
                    <div className="flex items-center gap-3 mb-1">
                      <h3 className="text-[18px] font-black tracking-[-0.01em] uppercase text-foreground">
                        {cert.title}
                      </h3>
                      {cert.link && (
                        <svg className="w-4 h-4 text-muted-foreground group-hover:text-stone-gold transition-colors -translate-x-1 group-hover:translate-x-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                          <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
                        </svg>
                      )}
                    </div>
                    <span className="text-[11px] tracking-[0.1em] uppercase text-stone-gold font-semibold block mb-4">
                      {cert.subtitle}
                    </span>
                    <p className="text-[14px] leading-[1.7] text-muted-foreground font-light">
                      {cert.description}
                    </p>
                  </div>
                </CardWrapper>
              </motion.div>
            );
          })}
        </div>

        {/* Trust badges strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-16 lg:mt-24 flex flex-wrap items-center justify-center gap-8 lg:gap-16 py-10 border-t border-b border-border"
        >
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            <span className="text-[12px] tracking-[0.1em] uppercase font-semibold text-foreground">GST Registered</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <span className="text-[12px] tracking-[0.1em] uppercase font-semibold text-foreground">IEC Authorized</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 9.749c0 .413-.028.82-.082 1.22M4.156 7.582C3.374 8.845 2.943 10.198 2.943 11.5c0 .413.028.82.082 1.22" />
            </svg>
            <span className="text-[12px] tracking-[0.1em] uppercase font-semibold text-foreground">Global Exports</span>
          </div>
          <div className="flex items-center gap-3">
            <svg className="w-5 h-5 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="text-[12px] tracking-[0.1em] uppercase font-semibold text-foreground">Direct Quarry Supply</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
