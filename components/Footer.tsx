"use client";

import Link from "next/link";
import Image from "next/image";
import { Phone, Mail, MapPin, Clock } from "lucide-react";

export default function Footer() {
  const serviceAreas = [
    "Lund",
    "Dalby",
    "Södra Sandby",
    "Staffanstorp",
    "Kävlinge",
    "Lomma",
    "Bjärred",
    "Genarp",
    "Veberöd",
  ];

  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{ viewTransitionName: "site-footer" }}
      className="bg-charcoal-dark text-white pt-24 pb-8 border-t border-dark-border"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section A – Map + Service Area Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-dark-border mb-16">
          {/* Google Maps iframe (left, 6 cols) */}
          <div className="lg:col-span-6">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-craft-accent mb-6">
              Lokal städhjälp i Lund med omnejd
            </h3>
            <div className="border border-dark-border relative w-full h-[280px] bg-charcoal-light overflow-hidden">
              <iframe
                src="https://maps.google.com/maps?q=Prennegatan%202,%20223%2053%20Lund&t=&z=14&ie=UTF8&iwloc=&output=embed"
                className="absolute inset-0 w-full h-full border-0 grayscale opacity-75 contrast-125"
                allowFullScreen
                loading="lazy"
                title="Städhjälpen i Lund Google Maps"
              />
            </div>
          </div>
          
          {/* Service area cities grid (right, 6 cols) */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div>
              <h3 className="text-sm font-semibold uppercase tracking-wider text-craft-accent mb-3">
                Vi städar i följande orter
              </h3>
              <p className="text-xs text-white/60 font-light mb-6">
                Vi utgår från centrala Lund och åtar oss städuppdrag i hela Lunds kommun samt angränsande orter i sydvästra Skåne.
              </p>
            </div>
            <div className="grid grid-cols-3 gap-3">
              {serviceAreas.map((loc) => (
                <span
                  key={loc}
                  className="text-[11px] bg-charcoal-light border border-dark-border/50 py-3 px-2 text-center text-white/80 font-light hover:border-craft-accent hover:text-white transition-all duration-300 cursor-default"
                >
                  {loc}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Section B – 4-Column Corporate Info */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
          {/* Col 1: Profile */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-3">
              <div className="relative w-9 h-9 rounded-full overflow-hidden">
                <Image src="/logo.jpg" fill className="object-cover" alt="Städhjälpen logo" />
              </div>
              <span className="font-display font-semibold text-base tracking-wider text-white uppercase">
                Städhjälpen
              </span>
            </Link>
            <p className="text-xs text-white/60 font-light leading-relaxed mt-2">
              Lokal städfirma i Lund med fokus på kvalitet, miljö och trygghet för våra kunder sedan starten.
            </p>
            <div className="text-[10px] text-white/40 mt-2 font-mono">
              F-skattsedel & Godkänd för RUT <br />
              Svanenmärkta städrutiner
            </div>
          </div>

          {/* Col 2: Navigation Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-craft-accent mb-6">
              Snabblänkar
            </h3>
            <ul className="flex flex-col gap-3.5 text-xs text-white/70 font-light">
              <li>
                <Link href="/" className="hover:text-craft-accent transition-colors">Hem</Link>
              </li>
              <li>
                <Link href="/om-oss" className="hover:text-craft-accent transition-colors">Om oss</Link>
              </li>
              <li>
                <Link href="/tjanster" className="hover:text-craft-accent transition-colors">Våra tjänster</Link>
              </li>
              <li>
                <Link href="/projekt" className="hover:text-craft-accent transition-colors">Utförda projekt</Link>
              </li>
              <li>
                <Link href="/kontakt" className="hover:text-craft-accent transition-colors">Begär Offert</Link>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact Details */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-craft-accent mb-6">
              Kontakt
            </h3>
            <ul className="flex flex-col gap-4 text-xs text-white/70 font-light">
              <li className="flex items-center gap-3">
                <Phone className="w-4 h-4 text-craft-accent shrink-0" />
                <a href="tel:+4646251010" className="hover:text-craft-accent transition-colors">046-25 10 10</a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-4 h-4 text-craft-accent shrink-0" />
                <a href="mailto:info@stadhjalpenilund.se" className="hover:text-craft-accent transition-colors">info@stadhjalpenilund.se</a>
              </li>
              <li className="flex items-center gap-3">
                <MapPin className="w-4 h-4 text-craft-accent shrink-0" />
                <span>Prennegatan 2, 223 53 Lund</span>
              </li>
            </ul>
          </div>

          {/* Col 4: Opening Hours */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-craft-accent mb-6">
              Öppettider
            </h3>
            <ul className="flex flex-col gap-3.5 text-xs text-white/70 font-light">
              <li className="flex gap-2">
                <Clock className="w-4 h-4 text-craft-accent shrink-0" />
                <div>
                  <span className="font-semibold block text-white">Måndag – Fredag</span>
                  <span className="text-[11px] text-white/60">08:00 – 16:00</span>
                </div>
              </li>
              <li className="flex gap-2">
                <Clock className="w-4 h-4 text-white/20 shrink-0" />
                <div>
                  <span className="font-semibold block text-white/40">Lördag – Söndag</span>
                  <span className="text-[11px] text-white/40">Stängt</span>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* Section C – Bottom Bar */}
        <div className="border-t border-dark-border pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-[10px] text-white/40">
            © {currentYear} Städhjälpen i Lund. Alla rättigheter reserverade.
          </p>
          <div className="flex gap-4 text-[10px] text-white/40">
            <Link href="#" className="hover:text-craft-accent transition-colors">Sitemap</Link>
            <span>•</span>
            <Link href="#" className="hover:text-craft-accent transition-colors">Integritetspolicy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
