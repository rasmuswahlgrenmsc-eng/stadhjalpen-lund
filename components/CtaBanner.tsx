"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CtaBanner() {
  return (
    <section className="bg-charcoal-dark text-white py-24 border-t border-b border-dark-border relative overflow-hidden">
      {/* Background glow using forest green #307d34 at 8% opacity */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(48,125,52,0.08),transparent_50%)]" />
      <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
        <div className="flex items-center justify-center gap-2 mb-4">
          <span className="w-6 h-[1.5px] bg-craft-accent" />
          <span className="text-[10px] sm:text-xs font-semibold uppercase tracking-wider text-craft-accent">
            Hållbarhet & Trygghet
          </span>
          <span className="w-6 h-[1.5px] bg-craft-accent" />
        </div>
        
        <h2 className="text-3xl md:text-5xl font-display font-light mb-6 leading-tight">
          Hitta den rätta gröna städhjälpen <br />
          <span className="font-semibold text-craft-accent">för ditt hem eller kontor.</span>
        </h2>
        
        <p className="text-sm md:text-base text-white/70 font-light mb-10 max-w-xl mx-auto leading-relaxed">
          Kontakta Städhjälpen i Lund för ett miljövänligt och personligt städupplägg. Vi städar med Svanenmärkta produkter och lämnar full städgaranti.
        </p>
        
        <Link
          href="/kontakt"
          className="inline-flex items-center gap-2 bg-craft-accent hover:bg-white hover:text-charcoal-dark text-white text-xs font-semibold uppercase tracking-wider px-8 py-4.5 transition-all duration-300 shadow-xl shadow-craft-accent/15"
        >
          <span>Boka Fri Offert</span>
          <ArrowRight className="w-4 h-4" />
        </Link>
      </div>
    </section>
  );
}
