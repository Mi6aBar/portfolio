import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../i18n/LanguageContext";
import { MobileSectionSpoiler } from "./MobileSectionSpoiler";

function DeltaMark({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-center justify-center font-serif leading-none text-amber-400 ${className ?? ""}`}
    >
      Δ
    </span>
  );
}

export function SitesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="sites"
      className="max-md:py-0 md:py-12 px-4 sm:px-6 w-full bg-[#0F0F0F] max-md:border-b max-md:border-white/5 md:border-b md:border-white/5 md:bg-gradient-to-b md:from-white/[0.02] md:to-transparent scroll-mt-11"
    >
      <div className="max-w-7xl mx-auto">
        <MobileSectionSpoiler
          title={t.sites.title}
          sectionId="sites"
          preview={
            <span className="flex items-center gap-2">
              <DeltaMark className="w-9 h-9 rounded-xl border border-white/10 text-xl" />
            </span>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
            <motion.a
              href="/delta"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.99 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                opacity: { duration: 0.5, ease: "easeOut" },
                y: { duration: 0.5, ease: "easeOut" },
                scale: { type: "spring", stiffness: 380, damping: 22 },
              }}
              className="group relative z-0 hover:z-30 flex flex-col items-center text-center p-4 sm:p-6 md:p-7 rounded-2xl glass-card glass-card-hover hover:border-amber-400/40 transition-colors h-full will-change-transform"
            >
              <DeltaMark className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl border-2 border-white/10 group-hover:border-amber-400/50 transition-colors shadow-xl mb-4 sm:mb-5 text-5xl sm:text-6xl shrink-0" />

              <h3 className="text-lg sm:text-xl md:text-2xl tracking-tighter mb-2 sm:mb-3">
                {t.sites.delta.title}
              </h3>
              <p className="text-xs sm:text-sm text-white/55 leading-relaxed mb-5 sm:mb-6 flex-1">
                {t.sites.delta.description}
              </p>

              <span className="inline-flex items-center gap-2 text-[10px] sm:text-xs uppercase tracking-widest text-white/70 group-hover:text-amber-400 transition-colors border-b border-white/20 group-hover:border-current pb-1">
                {t.sites.open}
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </span>
            </motion.a>
          </div>
        </MobileSectionSpoiler>
      </div>
    </section>
  );
}
