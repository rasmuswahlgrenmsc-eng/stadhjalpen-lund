"use client";

import { motion } from "framer-motion";
import { Leaf, ShieldAlert, Sparkles, Briefcase } from "lucide-react";
import Link from "next/link";

export default function Services() {
  const servicesList = [
    {
      Icon: Leaf,
      title: "Hemstädning abonnemang",
      description: "Regelbunden veckostädning eller varannan vecka med Svanenmärkta och biologiskt nedbrytbara medel. Samma städare varje gång.",
      tag: "50% RUT-avdrag",
      href: "/tjanster",
    },
    {
      Icon: ShieldAlert,
      title: "Flyttstädning med Garanti",
      description: "Komplett och godkänd flyttstädning inför försäljning eller överlämning. Vi lämnar full garanti enligt Mäklarsamfundets krav.",
      tag: "Full flyttgaranti",
      href: "/tjanster",
    },
    {
      Icon: Briefcase,
      title: "Kontorsstädning & Företagsstäd",
      description: "Trivsamma och rena kontorsmiljöer för dina anställda. Flexibla intervaller anpassade efter ert företags arbetstider.",
      tag: "För Företag",
      href: "/tjanster",
    },
    {
      Icon: Sparkles,
      title: "Professionell Fönsterputs",
      description: "Kristallklara fönster fria från ränder på både in- och utsida. Vi putsar lägenheter, villor och butikslokaler i Lund.",
      tag: "Snabbt & Rändfritt",
      href: "/tjanster",
    },
  ];

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" as const },
    },
  };

  return (
    <section className="py-24 bg-cream-dark border-t border-sand-border relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-craft-accent" />
            <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
              Våra Miljövänliga Tjänster
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-display font-light text-charcoal-dark leading-[1.2]">
            Hållbar och trygg städning <span className="font-semibold text-craft-accent">i centrala Lund</span>
          </h2>
        </div>

        {/* Bento Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {servicesList.map((service, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              className="bg-white border border-sand-border/70 p-8 flex flex-col justify-between group transition-all duration-300 hover:border-craft-accent hover:shadow-xl hover:shadow-craft-accent/5 relative overflow-hidden"
            >
              {/* Ambient glow on hover */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-[radial-gradient(circle_at_top_right,rgba(48,125,52,0.08),transparent_70%)] group-hover:bg-[radial-gradient(circle_at_top_right,rgba(48,125,52,0.15),transparent_70%)] transition-all duration-500" />

              {/* Icon + Tag row */}
              <div className="flex items-center justify-between mb-8">
                <div className="p-3 bg-cream-base border border-sand-border/50 text-charcoal-dark group-hover:bg-craft-accent group-hover:text-white group-hover:border-craft-accent transition-all duration-300">
                  <service.Icon className="w-6 h-6" />
                </div>
                <span className="text-[10px] font-semibold uppercase tracking-wider text-craft-accent bg-cream-base px-2.5 py-1 border border-sand-border/40">
                  {service.tag}
                </span>
              </div>

              {/* Title + Description */}
              <div>
                <h3 className="text-lg font-semibold text-charcoal-dark mb-3 group-hover:text-craft-accent transition-colors">
                  {service.title}
                </h3>
                <p className="text-sm text-charcoal-dark/75 font-light leading-relaxed mb-6">
                  {service.description}
                </p>
              </div>

              {/* CTA link at bottom */}
              <Link
                href="/kontakt"
                className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-charcoal-dark group-hover:text-craft-accent transition-colors pt-4 border-t border-sand-border/40 w-full"
              >
                <span>Få Prisförslag</span>
                <span className="transform group-hover:translate-x-1 transition-transform">→</span>
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
