"use client";

import { useScroll, useTransform, motion } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, ArrowRight, ShieldCheck, Leaf, Sparkles, Award } from "lucide-react";

export default function Hero() {
  const { scrollY } = useScroll();
  const bgScale = useTransform(scrollY, [0, 800], [1, 1.15]);
  const introOpacity = useTransform(scrollY, [0, 450], [1, 0]);
  const introY = useTransform(scrollY, [0, 450], [0, -80]);
  const overlayOpacity = useTransform(scrollY, [0, 800], [0.65, 0.4]);

  const trustBadges = [
    {
      Icon: Leaf,
      title: "Svanenmärkt & Miljövänligt",
      subtext: "Skonsamma rengöringsmetoder",
    },
    {
      Icon: ShieldCheck,
      title: "RUT-Avdrag Direkt",
      subtext: "50% rabatt direkt på fakturan",
    },
    {
      Icon: Sparkles,
      title: "Lokal & Erfaren Personal",
      subtext: "Vi utgår från centrala Lund",
    },
    {
      Icon: Award,
      title: "Nöjd Kund-Garanti",
      subtext: "Vi åtgärdar allt inom 48h",
    },
  ];

  return (
    <>
      {/* Layer 1 – Fullscreen Landing Cover */}
      <div className="relative h-screen w-full overflow-hidden sticky top-0 z-0">
        <motion.div style={{ scale: bgScale }} className="absolute inset-0 bg-charcoal-dark">
          <Image
            src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1600&q=80"
            fill
            priority
            alt="Städhjälpen i Lund miljövänlig städning"
            className="object-cover"
          />
        </motion.div>
        <motion.div style={{ opacity: overlayOpacity }} className="absolute inset-0 bg-black z-10" />
        
        <motion.div
          style={{ opacity: introOpacity, y: introY }}
          className="absolute inset-0 z-20 flex flex-col items-center justify-center text-center px-6"
        >
          {/* Logo container */}
          <div className="relative w-40 h-40 mb-6 brightness-0 invert flex items-center justify-center">
            <Image
              src="/logo.jpg"
              width={160}
              height={160}
              priority
              alt="Städhjälpen Logo White"
              className="object-contain rounded-full"
            />
          </div>
          
          <h2 className="text-sm sm:text-base font-semibold uppercase tracking-[0.2em] text-white mb-3">
            Din Miljövänliga Städfirma i Lund
          </h2>
          
          <p className="text-white/80 text-xs sm:text-sm font-light max-w-md tracking-wider mb-8">
            Vi städar med Svanenmärkta produkter och garanterar högsta kvalitet för ett renare hem och en grönare planet.
          </p>

          {/* Animated scroll indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 font-medium">
              Scrolla för att utforska
            </span>
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" as const }}
            >
              <ChevronDown className="w-5 h-5 text-white" />
            </motion.div>
          </div>
        </motion.div>
      </div>

      {/* Layer 2 – Content Section */}
      <section className="relative z-10 bg-cream-base border-t border-sand-border py-24 md:py-32 shadow-[0_-15px_30px_rgba(0,0,0,0.03)]">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
            {/* Left: Text, Title, CTAs, Trust Badges */}
            <div className="lg:col-span-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-[1px] bg-craft-accent" />
                <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                  Miljöcertifierad städservice i Skåne
                </span>
              </div>

              <h1 className="text-4xl sm:text-5xl md:text-6xl font-display font-light text-charcoal-dark leading-[1.1] mb-6">
                Miljövänlig städning <br />
                <span className="font-semibold text-craft-accent">för ett friskare hem.</span>
              </h1>

              <p className="text-base md:text-lg text-charcoal-dark/80 font-light leading-relaxed mb-8 max-w-xl">
                Städhjälpen i Lund erbjuder professionell hemstädning, flyttstädning och företagsstädning med ett unikt fokus på hållbarhet. Genom att enbart använda Svanenmärkta och biologiskt nedbrytbara medel tar vi hand om dina lokaler samtidigt som vi minimerar kemikalieutsläpp.
              </p>

              {/* CTA Pair */}
              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link
                  href="/kontakt"
                  className="bg-charcoal-dark hover:bg-craft-accent text-white text-sm font-semibold uppercase tracking-wider px-8 py-4.5 flex items-center justify-center gap-2 transition-all duration-300 hover:shadow-xl hover:shadow-craft-accent/15"
                >
                  <span>Boka Offert</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/projekt"
                  className="border border-charcoal-dark/30 hover:border-craft-accent text-charcoal-dark hover:text-craft-accent text-sm font-semibold uppercase tracking-wider px-8 py-4.5 flex items-center justify-center gap-2 transition-all duration-300"
                >
                  <span>Våra Projekt</span>
                </Link>
              </div>

              {/* Trust Badges grid (2×2) */}
              <div className="grid grid-cols-2 gap-y-4 gap-x-6 border-t border-sand-border/80 pt-8">
                {trustBadges.map((badge, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <badge.Icon className="w-5 h-5 text-craft-accent shrink-0 mt-0.5" />
                    <div>
                      <h4 className="text-xs font-semibold text-charcoal-dark">{badge.title}</h4>
                      <p className="text-[11px] text-charcoal-dark/70 font-light">{badge.subtext}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Feature Image with glassmorphism badge overlay */}
            <div className="lg:col-span-6 relative w-full h-[350px] sm:h-[450px] lg:h-[500px]">
              <div className="w-full h-full relative border border-sand-border shadow-2xl overflow-hidden group bg-charcoal-light">
                <Image
                  src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80"
                  fill
                  alt="Städhjälpen i Lund professionellt städarbete"
                  className="object-cover transition-transform duration-[4000ms] group-hover:scale-105"
                />
                <div className="absolute bottom-6 left-6 glassmorphism-dark text-white p-5 max-w-sm">
                  <p className="text-[10px] uppercase tracking-wider text-craft-accent font-semibold mb-1">
                    Lund, Dalby & Staffanstorp
                  </p>
                  <h3 className="font-display font-medium text-base mb-1">
                    Skinande rent utan skadliga ämnen
                  </h3>
                  <p className="text-xs text-white/70 font-light">
                    Med våra gröna checklistor och certifierade medarbetare garanterar vi ett fräscht och giftfritt städresultat.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
