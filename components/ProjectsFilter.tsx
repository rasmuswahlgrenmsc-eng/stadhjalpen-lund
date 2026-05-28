"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { MapPin, ArrowUpRight } from "lucide-react";
import BeforeAfter from "@/components/BeforeAfter";

interface Project {
  title: string;
  location: string;
  category: string;
  image: string;
  description: string;
}

export default function ProjectsFilter() {
  const [activeCategory, setActiveCategory] = useState("Alla");

  const categories = ["Alla", "Hemstädning", "Flyttstädning", "Kontorsstädning", "Fönsterputsning"];

  const projects: Project[] = [
    {
      title: "Grön Veckostädning Lägenhet",
      location: "Lund",
      category: "Hemstädning",
      image: "https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=800&q=80",
      description: "Abonnemangsstädning utförd med 100% Svanenmärkta produkter i centrala Lund.",
    },
    {
      title: "Flyttstädning Radhus",
      location: "Dalby",
      category: "Flyttstädning",
      image: "https://images.unsplash.com/photo-1527515637462-cff94eecc1ac?auto=format&fit=crop&w=800&q=80",
      description: "Noggrann flyttstädning av 130 kvm radhus med full garanti och godkänd besiktning.",
    },
    {
      title: "Kontorsstädning Arkitektbyrå",
      location: "Lund",
      category: "Kontorsstädning",
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=800&q=80",
      description: "Löpande företagsstädning med fokus på dammfria ytor och hållbar arbetsmiljö.",
    },
    {
      title: "Fönsterputsning Villa",
      location: "Staffanstorp",
      category: "Fönsterputsning",
      image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80",
      description: "Rändfri fönsterputsning av 16 fönster inklusive avtorkning av bågar och bleck.",
    },
  ];

  const filteredProjects =
    activeCategory === "Alla"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <div className="space-y-20">
      {/* BeforeAfter Slider Section */}
      <section className="bg-white border border-sand-border p-6 md:p-10">
        <div className="max-w-3xl mx-auto space-y-6">
          <div className="text-center">
            <span className="text-[10px] font-semibold uppercase tracking-wider text-craft-accent">
              Kvalitetsgaranti
            </span>
            <h2 className="text-xl md:text-2xl font-display font-light text-charcoal-dark mt-2">
              Se vårt fantastiska <span className="font-semibold text-craft-accent">städresultat</span>
            </h2>
          </div>
          <BeforeAfter
            beforeImage="https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=800&q=80"
            afterImage="https://images.unsplash.com/photo-1584622781564-1d987f7333c1?auto=format&fit=crop&w=800&q=80"
            beforeAlt="Dammig diskbänk innan städning"
            afterAlt="Ren skinande diskbänk efter miljövänlig städning"
          />
        </div>
      </section>

      {/* Filter Tabs & Grid */}
      <section className="space-y-12">
        {/* Category Tabs */}
        <div className="flex flex-wrap gap-2.5 justify-center">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 text-xs font-semibold uppercase tracking-wider transition-all duration-300 ${
                activeCategory === cat
                  ? "bg-charcoal-dark text-white"
                  : "bg-cream-dark hover:bg-sand-border/50 text-charcoal-dark/70"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Filter Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.title}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="bg-white border border-sand-border flex flex-col justify-between group overflow-hidden"
              >
                {/* Image container */}
                <div className="relative w-full h-[240px] overflow-hidden bg-charcoal-light">
                  <Image
                    src={project.image}
                    fill
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                    alt={project.title}
                  />
                  <span className="absolute top-4 left-4 glassmorphism text-charcoal-dark text-[10px] font-semibold uppercase tracking-wider px-3 py-1.5">
                    {project.category}
                  </span>
                </div>

                {/* Body details */}
                <div className="p-8 space-y-4">
                  <div className="flex items-center gap-1.5 text-craft-accent text-[11px] font-semibold uppercase tracking-wider">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{project.location}</span>
                  </div>
                  
                  <h3 className="text-lg font-semibold text-charcoal-dark group-hover:text-craft-accent transition-colors">
                    {project.title}
                  </h3>
                  
                  <p className="text-sm text-charcoal-dark/70 font-light leading-relaxed">
                    {project.description}
                  </p>
                </div>

                {/* Bottom link */}
                <Link
                  href="/kontakt"
                  className="mx-8 mb-8 pt-4 border-t border-sand-border/50 flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-charcoal-dark group-hover:text-craft-accent transition-colors"
                >
                  <span>Begär liknande prisförslag</span>
                  <ArrowUpRight className="w-4 h-4 transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                </Link>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
}
