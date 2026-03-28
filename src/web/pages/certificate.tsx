import { useRoute } from "wouter";
import { motion } from "motion/react";

const certificates: Record<string, { title: string; subtitle: string; image: string; details: string[] }> = {
  iec: {
    title: "IEC Certificate",
    subtitle: "Importer-Exporter Code",
    image: "/certificates/iec-certificate.jpg",
    details: [
      "IEC: CNNPC5978H",
      "Firm Name: SOUTH STONE EXPORTS",
      "Nature: Proprietorship",
      "Date of Issue: 01/02/2026",
      "Signatory: Challa Venu",
      "Address: Chimkurthy Ramnagar 6th Line, Chimakurthy, PRAKASAM, ANDHRA PRADESH, 523226",
      "File Number: VSPIECPAPPLY00006762AM26",
    ],
  },
  gst: {
    title: "GST Certificate",
    subtitle: "Goods & Services Tax Registration",
    image: "/certificates/gst-certificate.jpg",
    details: [
      "GSTIN: 37CNNPC5978H1ZF",
      "Legal Name: CHALLA VENU",
      "Trade Name: SOUTH STONE EXPORTS",
      "Constitution: Proprietorship",
      "Address: Building No. 163, Ramnagar 6th Line, Chimakurthy, Prakasam, Andhra Pradesh, 523226",
      "Period of Validity From: 19/12/2025",
      "Period of Validity To: Not Applicable",
      "Type of Registration: Regular",
      "Date of Issue: 19/12/2025",
    ],
  },
};

export default function CertificatePage() {
  const [, params] = useRoute("/certificate/:type");
  const type = params?.type as string;
  const cert = certificates[type];

  if (!cert) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white">
        <div className="text-center">
          <h1 className="text-[24px] font-black uppercase tracking-[-0.02em] text-foreground mb-4">Certificate Not Found</h1>
          <a href="/#certifications" className="text-[12px] tracking-[0.15em] uppercase font-semibold text-stone-gold hover:underline">
            &larr; Back to Certifications
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#FAFAFA]">
      {/* Header */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <a href="/" className="flex flex-col leading-none">
              <span className="text-[15px] lg:text-[18px] font-black tracking-[0.2em] uppercase text-foreground">
                South Stone
              </span>
              <span className="text-[9px] lg:text-[10px] tracking-[0.35em] uppercase text-muted-foreground font-medium">
                Exports
              </span>
            </a>
            <a
              href="/#certifications"
              className="inline-flex items-center gap-2 text-[12px] tracking-[0.15em] uppercase font-semibold text-foreground hover:text-stone-gold transition-colors"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
              </svg>
              Back
            </a>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-24 lg:pt-32 pb-16 lg:pb-24">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-10">
          {/* Title */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-12 lg:mb-16"
          >
            <div className="flex items-center gap-4 mb-4">
              <svg className="w-6 h-6 text-stone-gold" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
              </svg>
              <span className="text-[11px] tracking-[0.2em] uppercase text-stone-gold font-semibold">{cert.subtitle}</span>
            </div>
            <h1 className="text-[clamp(2rem,4.5vw,4rem)] font-black leading-[0.95] tracking-[-0.03em] uppercase text-foreground">
              {cert.title}
            </h1>
          </motion.div>

          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16">
            {/* Certificate Image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-7"
            >
              <div className="bg-white border border-border p-4 lg:p-6 shadow-sm">
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-auto"
                />
              </div>
            </motion.div>

            {/* Details */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="lg:col-span-5"
            >
              <div className="bg-white border border-border p-8 lg:p-10">
                <h2 className="text-[14px] font-bold tracking-[0.1em] uppercase text-foreground mb-6">
                  Certificate Details
                </h2>
                <div className="space-y-4">
                  {cert.details.map((detail, i) => {
                    const colonIdx = detail.indexOf(": ");
                    const hasLabel = colonIdx > -1;
                    return (
                      <div key={i} className="border-b border-border/50 pb-4 last:border-0 last:pb-0">
                        {hasLabel ? (
                          <>
                            <span className="text-[10px] tracking-[0.15em] uppercase text-muted-foreground font-semibold block mb-1">
                              {detail.substring(0, colonIdx)}
                            </span>
                            <span className="text-[14px] text-foreground font-medium">{detail.substring(colonIdx + 2)}</span>
                          </>
                        ) : (
                          <span className="text-[14px] text-muted-foreground leading-relaxed">{detail}</span>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Trust badge */}
                <div className="mt-8 pt-6 border-t border-border">
                  <div className="flex items-center gap-3 text-[#25D366]">
                    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    <span className="text-[12px] tracking-[0.1em] uppercase font-semibold text-foreground">Verified & Active</span>
                  </div>
                </div>
              </div>

              {/* Back link */}
              <a
                href="/#certifications"
                className="mt-6 inline-flex items-center gap-2 text-[12px] tracking-[0.15em] uppercase font-semibold text-muted-foreground hover:text-foreground transition-colors"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
                </svg>
                Back to all certifications
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
