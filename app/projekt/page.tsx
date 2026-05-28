import { ViewTransition } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ProjectsFilter from "@/components/ProjectsFilter";

export const metadata: Metadata = {
  title: "Våra Projekt & Referenser – Städhjälpen i Lund",
  description: "Se exempel på städuppdrag utförda i Lund, Dalby och Staffanstorp. Utforska före- och efterbilder på hemstädning, flyttstädning och kontorsstädning.",
};

export default function ProjectsPage() {
  return (
    <>
      <Navbar />
      <ViewTransition name="page-main">
        <main className="flex-1 pt-32 bg-cream-base pb-24">
          {/* Header Section */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-craft-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                Utförda Uppdrag
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-light text-charcoal-dark leading-tight mb-6">
              Våra projekt & <br />
              <span className="font-semibold text-craft-accent">gröna städreferenser</span>
            </h1>
            <p className="text-lg text-charcoal-dark/70 font-light max-w-3xl leading-relaxed">
              Här presenterar vi ett urval av våra uppdrag i Lund med omnejd. Se hur våra Svanenmärkta metoder förvandlar olika miljöer till skinande rena ytor utan skadliga kemikalier.
            </p>
          </div>

          <div className="max-w-7xl mx-auto px-6 md:px-12">
            <ProjectsFilter />
          </div>
        </main>
      </ViewTransition>
      <Footer />
    </>
  );
}
