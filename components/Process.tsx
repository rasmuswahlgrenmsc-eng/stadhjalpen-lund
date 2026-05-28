"use client";

import { motion } from "framer-motion";
import { ClipboardList, FileCheck, Leaf, ShieldAlert, CheckCircle } from "lucide-react";
import Link from "next/link";

export default function Process() {
  const steps = [
    {
      Icon: ClipboardList,
      title: "1. Skicka förfrågan",
      description: "Fyll i dina önskemål och yta i vårt enkla offertverktyg.",
    },
    {
      Icon: FileCheck,
      title: "2. Fast prisförslag",
      description: "Vi återkopplar snabbt med en fast, skräddarsydd städoffert.",
    },
    {
      Icon: Leaf,
      title: "3. Miljövänlig städning",
      description: "Våra certifierade städare gör rent med Svanenmärkta medel.",
    },
    {
      Icon: CheckCircle,
      title: "4. Besiktning & Garanti",
      description: "Vi garanterar att du blir 100% nöjd med städresultatet.",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.7, ease: "easeOut" as const },
    },
  };

  return (
    <section className="py-24 bg-cream-base border-t border-sand-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="text-center mb-20 max-w-2xl mx-auto">
          <div className="flex items-center justify-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-craft-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Vår Arbetsprocess
            </span>
            <span className="w-8 h-[1px] bg-craft-accent" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-charcoal-dark leading-[1.2]">
            Enkelt, tryggt och <span className="font-semibold text-craft-accent">100% miljövänligt</span>
          </h2>
        </div>

        {/* Timeline Grid */}
        <div className="relative">
          {/* Desktop connector line */}
          <div className="hidden lg:block absolute top-8 left-12 right-12 h-[1px] bg-sand-border z-0" />

          <motion.div
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 relative z-10"
          >
            {steps.map((step, index) => (
              <motion.div key={index} variants={itemVariants} className="flex flex-col items-center text-center">
                {/* Step Circle */}
                <div className="relative w-16 h-16 rounded-full bg-white border border-sand-border flex items-center justify-center shadow-sm mb-6">
                  <step.Icon className="w-6 h-6 text-craft-accent" />
                  {/* Step Number Badge */}
                  <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-craft-accent text-white text-[10px] font-semibold flex items-center justify-center">
                    0{index + 1}
                  </div>
                </div>

                <h3 className="text-base font-semibold text-charcoal-dark mb-3">{step.title}</h3>
                <p className="text-xs sm:text-sm text-charcoal-dark/70 font-light leading-relaxed px-4">
                  {step.description}
                </p>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Guarantee Banner */}
        <div className="mt-20 bg-white border border-sand-border/80 p-8 md:p-10 flex flex-col md:flex-row items-center justify-between gap-8 max-w-4xl mx-auto shadow-sm">
          <div className="max-w-xl">
            <div className="flex items-center gap-2 mb-3">
              <ShieldAlert className="w-5 h-5 text-craft-accent shrink-0" />
              <h3 className="text-base font-semibold text-charcoal-dark">
                Miljövänlig garanti & trygghet
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-charcoal-dark/75 font-light leading-relaxed">
              Vi lämnar alltid 100% nöjd kund-garanti på samtliga städuppdrag. Om du mot förmodan inte skulle vara helt nöjd med städningen åtgärdar vi eventuella brister kostnadsfritt inom 48 timmar.
            </p>
          </div>
          <Link
            href="/kontakt"
            className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-4 transition-all duration-300 w-full md:w-auto text-center"
          >
            Få Prisförslag
          </Link>
        </div>
      </div>
    </section>
  );
}
