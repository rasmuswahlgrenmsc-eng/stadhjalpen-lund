import { ViewTransition } from "react";
import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import QuoteForm from "@/components/QuoteForm";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export const metadata: Metadata = {
  title: "Kontakta Oss – Städhjälpen i Lund",
  description: "Få ett kostnadsfritt prisförslag på miljövänlig städning i Lund. Fyll i vårt onlineverktyg eller kontakta oss via telefon/e-post.",
};

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <ViewTransition name="page-main">
        <main className="flex-1 pt-32 bg-cream-base pb-12">
          {/* Header Section */}
          <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
            <div className="flex items-center gap-2 mb-4">
              <span className="w-8 h-[1px] bg-craft-accent" />
              <span className="text-xs font-semibold uppercase tracking-wider text-craft-accent">
                Kostnadsfri Offert
              </span>
            </div>
            <h1 className="text-4xl md:text-6xl font-display font-light text-charcoal-dark leading-tight mb-6">
              Hitta din miljövänliga <br />
              <span className="font-semibold text-craft-accent">städhjälp i Lund</span>
            </h1>
            <p className="text-lg text-charcoal-dark/70 font-light max-w-3xl leading-relaxed">
              Fyll i vårt offertformulär nedan så återkommer vi med ett fast prisförslag inom 2 timmar under kontorstid. För övriga frågor är du varmt välkommen att ringa eller e-posta oss.
            </p>
          </div>

          {/* Form Section */}
          <QuoteForm />

          {/* Contact Details Cards */}
          <section className="py-16 max-w-7xl mx-auto px-6 md:px-12 border-t border-sand-border/60">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <div className="bg-white border border-sand-border p-8 flex gap-4 items-start">
                <div className="p-3 bg-cream-dark text-craft-accent shrink-0 border border-sand-border/30">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark/50 mb-1">Ring oss</h4>
                  <a href="tel:+4646251010" className="text-sm font-semibold text-charcoal-dark hover:text-craft-accent transition-colors">
                    046-25 10 10
                  </a>
                  <p className="text-[10px] text-charcoal-dark/40 font-light mt-1">Vardagar 08:00 - 16:00</p>
                </div>
              </div>

              <div className="bg-white border border-sand-border p-8 flex gap-4 items-start">
                <div className="p-3 bg-cream-dark text-craft-accent shrink-0 border border-sand-border/30">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark/50 mb-1">E-post</h4>
                  <a href="mailto:info@stadhjalpenilund.se" className="text-sm font-semibold text-charcoal-dark hover:text-craft-accent transition-colors">
                    info@stadhjalpenilund.se
                  </a>
                  <p className="text-[10px] text-charcoal-dark/40 font-light mt-1">Svarar oftast inom 2 timmar</p>
                </div>
              </div>

              <div className="bg-white border border-sand-border p-8 flex gap-4 items-start">
                <div className="p-3 bg-cream-dark text-craft-accent shrink-0 border border-sand-border/30">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark/50 mb-1">Kontorsadress</h4>
                  <span className="text-sm font-semibold text-charcoal-dark">
                    Prennegatan 2
                  </span>
                  <p className="text-[10px] text-charcoal-dark/40 font-light mt-1">223 53 Lund, Sverige</p>
                </div>
              </div>

              <div className="bg-white border border-sand-border p-8 flex gap-4 items-start">
                <div className="p-3 bg-cream-dark text-craft-accent shrink-0 border border-sand-border/30">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-charcoal-dark/50 mb-1">Kontorstider</h4>
                  <span className="text-sm font-semibold text-charcoal-dark">
                    Mån-Fre: 08:00-16:00
                  </span>
                  <p className="text-[10px] text-charcoal-dark/40 font-light mt-1">Helger stängt</p>
                </div>
              </div>
            </div>
          </section>
        </main>
      </ViewTransition>
      <Footer />
    </>
  );
}
