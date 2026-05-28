"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, ArrowRight, Phone } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();

  const isHome = pathname === "/";
  const threshold = isHome ? 250 : 50;

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > threshold) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [threshold]);

  const navLinks = [
    { name: "Hem", href: "/" },
    { name: "Om oss", href: "/om-oss" },
    { name: "Tjänster", href: "/tjanster" },
    { name: "Projekt", href: "/projekt" },
    { name: "Kontakt", href: "/kontakt" },
  ];

  let navStyles = "";
  if (isHome) {
    if (isScrolled) {
      navStyles = "translate-y-0 opacity-100 glassmorphism py-3 shadow-md border-b border-sand-border";
    } else {
      navStyles = "-translate-y-full opacity-0 pointer-events-none py-5";
    }
  } else {
    if (isScrolled) {
      navStyles = "translate-y-0 opacity-100 glassmorphism py-3 shadow-md border-b border-sand-border";
    } else {
      navStyles = "translate-y-0 opacity-100 bg-cream-base/90 py-5 border-b border-sand-border/50";
    }
  }

  return (
    <>
      <header
        style={{ viewTransitionName: "site-header" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${navStyles}`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3">
            <div className="relative w-10 h-10 overflow-hidden rounded-full">
              <Image src="/logo.jpg" fill className="object-cover" alt="Städhjälpen logo" />
            </div>
            <span className="font-display font-semibold text-lg tracking-wider text-charcoal-dark uppercase">
              Städhjälpen i Lund
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative text-xs font-semibold uppercase tracking-wider transition-colors duration-300 py-2 ${
                    isActive ? "text-craft-accent" : "text-charcoal-dark/70 hover:text-craft-accent"
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-craft-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-6">
            <a
              href="tel:+4646251010"
              className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-charcoal-dark/80 hover:text-craft-accent transition-colors"
            >
              <Phone className="w-4 h-4 text-craft-accent" />
              <span>046-25 10 10</span>
            </a>
            <Link
              href="/kontakt"
              className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors duration-300"
            >
              Få Fri Offert
            </Link>
          </div>

          {/* Mobile menu trigger */}
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden p-2 text-charcoal-dark hover:text-craft-accent transition-colors"
            aria-label="Öppna meny"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.4 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsOpen(false)}
              className="fixed inset-0 bg-black z-50 md:hidden"
            />
            {/* Drawer */}
            <motion.div
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 bottom-0 w-80 bg-cream-base z-50 p-8 shadow-2xl flex flex-col justify-between md:hidden border-l border-sand-border"
            >
              <div>
                <div className="flex items-center justify-between mb-12">
                  <div className="flex items-center gap-3">
                    <div className="relative w-8 h-8 rounded-full overflow-hidden">
                      <Image src="/logo.jpg" fill className="object-cover" alt="Städhjälpen logo" />
                    </div>
                    <span className="font-display font-semibold text-base tracking-wider text-charcoal-dark uppercase">
                      Städhjälpen
                    </span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="p-2 text-charcoal-dark hover:text-craft-accent transition-colors"
                    aria-label="Stäng meny"
                  >
                    <X className="w-6 h-6" />
                  </button>
                </div>

                <nav className="flex flex-col gap-6">
                  {navLinks.map((link) => {
                    const isActive = pathname === link.href;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setIsOpen(false)}
                        className={`text-sm font-semibold uppercase tracking-wider transition-colors py-2 border-b border-sand-border/30 flex justify-between items-center ${
                          isActive ? "text-craft-accent" : "text-charcoal-dark/70 hover:text-craft-accent"
                        }`}
                      >
                        <span>{link.name}</span>
                        {isActive && <span className="w-1.5 h-1.5 bg-craft-accent" />}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="flex flex-col gap-4 border-t border-sand-border/80 pt-6">
                <a
                  href="tel:+4646251010"
                  className="flex items-center gap-3 text-sm font-semibold uppercase tracking-wider text-charcoal-dark/80 hover:text-craft-accent transition-colors"
                >
                  <Phone className="w-5 h-5 text-craft-accent" />
                  <span>046-25 10 10</span>
                </a>
                <Link
                  href="/kontakt"
                  onClick={() => setIsOpen(false)}
                  className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider py-4 text-center flex items-center justify-center gap-2 transition-colors duration-300"
                >
                  <span>Få Fri Offert</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
