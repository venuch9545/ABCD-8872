import { useRef, useState } from "react";
import { motion, useInView, AnimatePresence } from "motion/react";
import { products, getWhatsAppUrl, type Product } from "../lib/products";

function ProductModal({ product, onClose }: { product: Product; onClose: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ duration: 0.3 }}
        onClick={(e) => e.stopPropagation()}
        className="bg-white max-w-3xl w-full max-h-[90vh] overflow-y-auto"
      >
        <div className="grid md:grid-cols-2">
          {/* Image */}
          <div className="aspect-square md:aspect-auto md:h-full overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Details */}
          <div className="p-8 lg:p-10 flex flex-col">
            <button
              onClick={onClose}
              className="self-end text-muted-foreground hover:text-foreground transition-colors mb-4"
              aria-label="Close"
            >
              <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="flex-1">
              <span className="text-[11px] tracking-[0.2em] uppercase text-stone-gold font-semibold">
                #{String(product.id).padStart(2, "0")}
              </span>
              <h3 className="text-[clamp(1.5rem,3vw,2.2rem)] font-black tracking-[-0.02em] uppercase text-foreground mt-2 mb-4">
                {product.name}
              </h3>
              <p className="text-[14px] leading-[1.7] text-muted-foreground mb-8">
                {product.description}
              </p>

              {/* Specs */}
              <div className="space-y-4 border-t border-border pt-6">
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-semibold">Origin</span>
                  <span className="text-[13px] text-foreground font-medium text-right">{product.origin}</span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-semibold">Color</span>
                  <span className="text-[13px] text-foreground font-medium text-right">{product.color}</span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-semibold">Finish</span>
                  <span className="text-[13px] text-foreground font-medium text-right">{product.finish}</span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-semibold">Slab Size</span>
                  <span className="text-[13px] text-foreground font-medium text-right">{product.slabSize}</span>
                </div>
                <div className="flex justify-between items-start">
                  <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-semibold">Thickness</span>
                  <span className="text-[13px] text-foreground font-medium text-right">{product.thickness}</span>
                </div>
              </div>
            </div>

            {/* CTA */}
            <a
              href={getWhatsAppUrl(product.name)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 flex items-center justify-center gap-2 bg-foreground text-white px-6 py-4 text-[11px] tracking-[0.2em] uppercase font-bold hover:bg-stone-gold transition-colors duration-300"
            >
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Inquire About {product.name}
            </a>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ProductCard({ product, index }: { product: Product; index: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [selected, setSelected] = useState(false);

  // Determine grid size - make some items larger for editorial feel
  const isLarge = index === 0 || index === 4 || index === 8;
  const isMedium = index === 2 || index === 5 || index === 9;

  return (
    <>
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 40 }}
        animate={isInView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.6, delay: (index % 3) * 0.1 }}
        className={`product-card group cursor-pointer ${
          isLarge ? "md:col-span-2 md:row-span-2" : isMedium ? "md:col-span-2" : ""
        }`}
        onClick={() => setSelected(true)}
      >
        <div className="relative overflow-hidden bg-secondary aspect-[4/3]">
          <img
            src={product.image}
            alt={product.name}
            className="w-full h-full object-cover"
            loading="lazy"
          />
          {/* Hover overlay */}
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/50 transition-all duration-500 flex items-end">
            <div className="p-5 lg:p-7 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
              <span className="text-[10px] tracking-[0.2em] uppercase text-white/60 font-semibold block mb-1">
                #{String(product.id).padStart(2, "0")}
              </span>
              <h3 className="text-[18px] lg:text-[22px] font-black uppercase text-white tracking-[-0.01em]">
                {product.name}
              </h3>
              <p className="text-[12px] text-white/70 mt-2 line-clamp-2 font-light">{product.description}</p>
              <div className="flex items-center gap-3 mt-4">
                <span className="text-[10px] tracking-[0.1em] uppercase text-white/50 font-medium">{product.finish.split(",")[0]}</span>
                <span className="w-1 h-1 rounded-full bg-white/30" />
                <span className="text-[10px] tracking-[0.1em] uppercase text-white/50 font-medium">{product.thickness}</span>
              </div>
            </div>
          </div>
        </div>
        {/* Below-image label */}
        <div className="flex items-center justify-between py-3">
          <div>
            <h4 className="text-[13px] font-bold tracking-[0.05em] uppercase text-foreground">{product.name}</h4>
            <p className="text-[11px] text-muted-foreground mt-0.5">{product.color}</p>
          </div>
          <svg className="w-4 h-4 text-muted-foreground group-hover:text-stone-gold transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 19.5l15-15m0 0H8.25m11.25 0v11.25" />
          </svg>
        </div>
      </motion.div>

      <AnimatePresence>
        {selected && <ProductModal product={product} onClose={() => setSelected(false)} />}
      </AnimatePresence>
    </>
  );
}

export function Products() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="products" className="py-24 lg:py-36 bg-[#FAFAFA]" ref={ref}>
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
        {/* Section Label */}
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          animate={isInView ? { opacity: 1, x: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center gap-4 mb-6"
        >
          <span className="text-[12px] tracking-[0.2em] uppercase text-muted-foreground font-semibold">02</span>
          <div className="w-12 h-[1px] bg-border" />
          <span className="text-[12px] tracking-[0.2em] uppercase text-muted-foreground font-medium">Our Products</span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-16 lg:mb-20"
        >
          <h2 className="text-[clamp(2rem,4.5vw,4rem)] font-black leading-[0.95] tracking-[-0.03em] uppercase text-foreground max-w-2xl">
            Explore Our
            <br />
            <span className="text-stone-gold">Featured</span> Granites
          </h2>
          <p className="text-[14px] text-muted-foreground max-w-sm leading-relaxed font-light">
            Each granite is hand-selected from India's premier quarries. Click any product for full specifications.
          </p>
        </motion.div>

        {/* Product Grid - Editorial asymmetric layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {products.map((product, i) => (
            <ProductCard key={product.id} product={product} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
