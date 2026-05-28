import { ViewTransition } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Leaf, ShieldCheck, Heart, Smile } from "lucide-react";

export const metadata: Metadata = {
  title: "Om oss – Städhjälpen i Lund",
  description: "Lär känna Städhjälpen i Lund. Vi städar med fokus på miljön, högsta noggrannhet och ansvarskänsla för att ge dig en enklare vardag.",
};

export default function AboutPage() {
  const values = [
    {
      Icon: Leaf,
      title: "Svanenmärkt städning",
      text: "Vi tar ansvar för miljön genom att använda Svanenmärkta och skonsamma rengöringsmedel i alla hem vi besöker.",
    },
    {
      Icon: ShieldCheck,
      title: "Full trygghet med ansvarsförsäkring",
      text: "Vi har ansvarsförsäkring, kollektivavtalade villkor och noggranna kontroller för att du ska känna dig helt trygg med oss.",
    },
    {
      Icon: Heart,
      title: "100% Nöjd kund-garanti",
      text: "Vi brinner för rena ytor och ett gott bemötande. Är du inte helt nöjd med städningen åtgärdar vi det kostnadsfritt.",
    },
    {
      Icon: Smile,
      title: "Lokal förankring i Lund",
      text: "Vi utgår från centrala Lund vilket ger oss korta inställelsetider, flexibilitet och en stark närhet till våra kunder.",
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
                Om Städhjälpen i Lund
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-light text-charcoal-dark leading-tight mb-8">
              En grönare städfirma för <br />
              <span className="font-semibold text-craft-accent">ett skinande rent Lund</span>
            </h1>
            <p className="text-lg text-charcoal-dark/70 font-light max-w-3xl leading-relaxed">
              Vi är den lokala städfirman med kontor på Prennegatan i centrala Lund. Vår filosofi är enkel: vi vill leverera städtjänster av absolut högsta kvalitet utan att kompromissa med miljön.
            </p>
          </div>

          {/* Story & Image Section */}
          <section className="py-20 bg-cream-dark border-t border-b border-sand-border/60">
            <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              <div className="lg:col-span-6 space-y-6">
                <h2 className="text-2xl md:text-3xl font-display font-light">
                  Noggrannhet, miljö och <span className="font-semibold text-craft-accent">omtanke</span>
                </h2>
                <p className="text-sm text-charcoal-dark/80 font-light leading-relaxed">
                  Som städfirma i Lund ser vi det som vår skyldighet att bidra till en mer hållbar stad. Genom att integrera Svanenmärkta metoder och medel i vårt dagliga arbete minskar vi kemikalieanvändningen och bidrar till en mer hälsosam inomhusmiljö för dig och din familj.
                </p>
                <p className="text-sm text-charcoal-dark/80 font-light leading-relaxed">
                  Vi vet att städning är en förtroendesak. Därför satsar vi mycket på vår personal genom fortbildning, ergonomiska verktyg och schyssta anställningsvillkor. Det skapar motiverade städare som gör sitt allra yttersta vid varje städtillfälle.
                </p>
                <div className="pt-4">
                  <Link
                    href="/kontakt"
                    className="inline-flex items-center gap-2 bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-4 transition-colors"
                  >
                    <span>Få en fri offert</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 relative h-[350px] sm:h-[450px] border border-sand-border">
                <Image
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&w=1200&q=80"
                  fill
                  alt="Miljövänlig städning utförd av Städhjälpen"
                  className="object-cover"
                />
              </div>
            </div>
          </section>

          {/* Values Grid Section */}
          <section className="py-24">
            <div className="max-w-7xl mx-auto px-6 md:px-12">
              <div className="text-center mb-16 max-w-xl mx-auto">
                <h2 className="text-3xl font-display font-light">
                  Våra fyra <span className="font-semibold text-craft-accent">kärnpunkter</span>
                </h2>
                <p className="text-xs sm:text-sm text-charcoal-dark/60 font-light mt-4">
                  Våra grundpelare är din trygghet och garant för en professionell städning.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {values.map((v, idx) => (
                  <div key={idx} className="bg-white border border-sand-border/80 p-8 flex gap-6 items-start">
                    <div className="p-3 bg-cream-dark border border-sand-border/50 text-craft-accent shrink-0">
                      <v.Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <h3 className="text-base font-semibold text-charcoal-dark mb-2">{v.title}</h3>
                      <p className="text-xs sm:text-sm text-charcoal-dark/70 font-light leading-relaxed">{v.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </main>
      </ViewTransition>
      <Footer />
    </>
  );
}
