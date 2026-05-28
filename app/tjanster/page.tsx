import { ViewTransition } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { ArrowRight, Leaf, Shield, Sparkles, Briefcase, Check } from "lucide-react";

export const metadata: Metadata = {
  title: "Våra Tjänster – Städhjälpen i Lund",
  description: "Se våra miljövänliga städtjänster: hemstädning, flyttstädning med städgaranti, kontorsstädning och fönsterputsning i Lund.",
};

export default function ServicesPage() {
  const fullServices = [
    {
      Icon: Leaf,
      title: "Miljövänlig Hemstädning",
      description: "Hemstädning på abonnemang varje vecka eller varannan vecka. Vi städar med Svanenmärkta och skonsamma produkter. Du får alltid samma städare för optimal trygghet.",
      features: [
        "Svanenmärkt och skonsamt rengöringsmaterial",
        "RUT-avdrag på 50% direkt på fakturan",
        "Samma städare vid varje tillfälle",
        "Anpassad städlista utifrån dina önskemål",
      ],
      tag: "100% Grönt abonnemang",
    },
    {
      Icon: Shield,
      title: "Flyttstädning med Garanti",
      description: "Flyttstädning utförd enligt Mäklarsamfundets hårda krav. Vi lämnar en full städgaranti vilket innebär att vi åtgärdar eventuella anmärkningar utan extra kostnad.",
      features: [
        "Full städgaranti för köpare och säljare",
        "Fönsterputsning ingår alltid i priset",
        "Rengöring av spis, ugn, fläkt, kyl och frys ingår",
        "Kostnadsfri besiktning",
      ],
      tag: "Städgaranti ingår",
    },
    {
      Icon: Briefcase,
      title: "Kontorsstädning för företag",
      description: "Skapa en ren och trivsam miljö på arbetsplatsen. Vi anpassar städschemat efter er verksamhets tider för att inte störa er dagliga drift.",
      features: [
        "Anpassat efter kontorets storlek och struktur",
        "Miljöcertifierade rengöringsmetoder",
        "Utbildade städare med sekretessavtal",
        "Flexibla tider (kvällar, tidiga morgnar eller helger)",
      ],
      tag: "Grön arbetsmiljö",
    },
    {
      Icon: Sparkles,
      title: "Fönsterputsning",
      description: "Rena och rändfria fönster som släpper in ljuset. Vi putsar fönster på villor, lägenheter och kontor i Lund med miljövänliga metoder.",
      features: [
        "Putsning av alla glasrutor (in- och utsida samt mellan rutorna)",
        "Avtorkning av karmar och bleck",
        "Vi har med oss egna stegar, redskap och medel",
        "Snabbt, effektivt och till fast pris",
      ],
      tag: "Fria karmar",
    },
  ];

  return (
    <>
      <Navbar />
      <ViewTransition name="page-main">
        <main className="flex-1 pt-32 bg-cream-base">
          {/* Header Section */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 mb-20">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-craft-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                Tjänster i Lund
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-light text-charcoal-dark leading-tight mb-8">
              Miljövänliga städtjänster <br />
              <span className="font-semibold text-craft-accent">med garanterad renhet</span>
            </h1>
            <p className="text-lg text-charcoal-dark/70 font-light max-w-3xl leading-relaxed">
              Städhjälpen i Lund erbjuder professionell, trygg och helt miljövänlig städning. Oavsett vilken tjänst du väljer kan du lita på att vi städar noggrant och med omtanke om vår planet.
            </p>
          </div>

          {/* Detailed Services list */}
          <section className="py-20 bg-cream-dark border-t border-sand-border/60">
            <div className="max-w-7xl mx-auto px-6 md:px-12 space-y-16">
              {fullServices.map((service, idx) => (
                <div
                  key={idx}
                  className="bg-white border border-sand-border p-8 md:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Left part: Title & Description */}
                  <div className="lg:col-span-7 space-y-6">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-cream-dark text-craft-accent border border-sand-border/40">
                        <service.Icon className="w-6 h-6" />
                      </div>
                      <div>
                        <span className="text-[10px] font-semibold uppercase tracking-wider text-craft-accent bg-cream-base border border-sand-border/40 px-2 py-0.5">
                          {service.tag}
                        </span>
                        <h2 className="text-xl md:text-2xl font-semibold text-charcoal-dark mt-1">
                          {service.title}
                        </h2>
                      </div>
                    </div>
                    <p className="text-sm text-charcoal-dark/80 font-light leading-relaxed">
                      {service.description}
                    </p>
                    <div className="pt-4">
                      <Link
                        href="/kontakt"
                        className="inline-flex items-center gap-2 bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-4 transition-colors"
                      >
                        <span>Begär Prisförslag</span>
                        <ArrowRight className="w-4 h-4" />
                      </Link>
                    </div>
                  </div>

                  {/* Right part: Features Checkmarks */}
                  <div className="lg:col-span-5 bg-cream-base border border-sand-border/50 p-6 md:p-8 space-y-4">
                    <h3 className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark/80">
                      Detta ingår alltid:
                    </h3>
                    <ul className="space-y-3">
                      {service.features.map((feat, fidx) => (
                        <li key={fidx} className="flex items-start gap-2.5 text-xs text-charcoal-dark/80 font-light">
                          <Check className="w-4 h-4 text-craft-accent shrink-0 mt-0.5" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </main>
      </ViewTransition>
      <Footer />
    </>
  );
}
