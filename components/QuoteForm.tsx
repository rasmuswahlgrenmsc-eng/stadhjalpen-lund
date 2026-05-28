"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, ArrowRight, ArrowLeft, Send, Sparkles, Shield, Leaf } from "lucide-react";

export default function QuoteForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: "",
    size: "",
    frequency: "",
    rut: true,
    description: "",
    name: "",
    phone: "",
    email: "",
    address: "",
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleServiceSelect = (val: string) => {
    setFormData((prev) => ({ ...prev, service: val }));
    setStep(2);
  };

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  const progressPercent = ((step - 1) / 3) * 100;

  const services = [
    { id: "hemstadning", label: "Hemstädning" },
    { id: "flyttstadning", label: "Flyttstädning" },
    { id: "kontorsstadning", label: "Kontorsstädning" },
    { id: "fonsterputsning", label: "Fönsterputsning" },
    { id: "storstadning", label: "Storstädning" },
    { id: "annat", label: "Annat uppdrag" },
  ];

  return (
    <section id="offert-funnel" className="py-20 bg-cream-base">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Form Area */}
          <div className="lg:col-span-8 bg-white border border-sand-border p-8 md:p-12 relative flex flex-col justify-between min-h-[500px]">
            {/* Progress Bar Container */}
            {!isSubmitted && (
              <div className="absolute top-0 left-0 right-0 h-1.5 bg-cream-dark">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${progressPercent}%` }}
                  transition={{ duration: 0.3 }}
                  className="h-full bg-craft-accent"
                />
              </div>
            )}

            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-16 flex flex-col items-center justify-center my-auto"
                >
                  <div className="w-16 h-16 rounded-full bg-craft-accent/10 text-craft-accent flex items-center justify-center mb-6">
                    <Check className="w-8 h-8" />
                  </div>
                  <h3 className="text-2xl font-display font-semibold text-charcoal-dark mb-4">
                    Tack för din förfrågan!
                  </h3>
                  <p className="text-sm text-charcoal-dark/70 font-light max-w-md mx-auto leading-relaxed mb-8">
                    Vi har tagit emot din förfrågan. Våra lokala städspecialister i Lund kommer att räkna på dina uppgifter och skicka ett prisförslag baserat på vår gröna prislista inom 2 timmar.
                  </p>
                  <button
                    onClick={() => {
                      setIsSubmitted(false);
                      setStep(1);
                      setFormData({
                        service: "",
                        size: "",
                        frequency: "",
                        rut: true,
                        description: "",
                        name: "",
                        phone: "",
                        email: "",
                        address: "",
                      });
                    }}
                    className="bg-charcoal-dark hover:bg-craft-accent text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors duration-300"
                  >
                    Skicka ny förfrågan
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key={step}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.25 }}
                  className="flex-1 flex flex-col justify-between"
                >
                  <form onSubmit={handleSubmit} className="flex-1 flex flex-col justify-between">
                    <div>
                      {/* Step Indicator Header */}
                      <div className="flex justify-between items-center mb-8">
                        <span className="text-[10px] font-semibold uppercase tracking-widest text-craft-accent">
                          Steg 0{step} av 04
                        </span>
                        <span className="text-xs text-charcoal-dark/50">
                          {step === 1 && "Välj tjänst"}
                          {step === 2 && "Yta & Frekvens"}
                          {step === 3 && "Beskrivning"}
                          {step === 4 && "Kontaktuppgifter"}
                        </span>
                      </div>

                      {/* STEP 1: Service Selection */}
                      {step === 1 && (
                        <div>
                          <h3 className="text-xl md:text-2xl font-display font-light text-charcoal-dark mb-6">
                            Vilken <span className="font-semibold text-craft-accent">städtjänst</span> är du intresserad av?
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                            {services.map((s) => (
                              <button
                                key={s.id}
                                type="button"
                                onClick={() => handleServiceSelect(s.label)}
                                className={`p-6 border text-left flex flex-col justify-between h-32 transition-all duration-300 ${
                                  formData.service === s.label
                                    ? "border-craft-accent bg-cream-dark text-craft-accent"
                                    : "border-sand-border hover:border-craft-accent hover:shadow-sm"
                                }`}
                              >
                                <span className="text-sm font-semibold tracking-wide">{s.label}</span>
                                <span className="text-[10px] uppercase tracking-wider text-charcoal-dark/50">
                                  Välj →
                                </span>
                              </button>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* STEP 2: Size & Scope */}
                      {step === 2 && (
                        <div>
                          <h3 className="text-xl md:text-2xl font-display font-light text-charcoal-dark mb-6">
                            Ange yta och <span className="font-semibold text-craft-accent">hur ofta</span> du vill ha städat
                          </h3>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark/70 mb-2">
                                Yta (kvadratmeter)
                              </label>
                              <input
                                type="text"
                                value={formData.size}
                                onChange={(e) => setFormData({ ...formData, size: e.target.value })}
                                placeholder="t.ex. 85 kvm"
                                className="w-full bg-cream-base border border-sand-border p-4 text-sm font-light text-charcoal-dark focus:outline-none focus:border-craft-accent transition-colors"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark/70 mb-2">
                                Önskat intervall
                              </label>
                              <select
                                value={formData.frequency}
                                onChange={(e) => setFormData({ ...formData, frequency: e.target.value })}
                                className="w-full bg-cream-base border border-sand-border p-4 text-sm font-light text-charcoal-dark focus:outline-none focus:border-craft-accent transition-colors"
                                required
                              >
                                <option value="">Välj frekvens</option>
                                <option value="Varje vecka">Varje vecka</option>
                                <option value="Varannan vecka">Varannan vecka</option>
                                <option value="Var fjärde vecka">Var fjärde vecka</option>
                                <option value="Engångstillfälle">Enstaka tillfälle</option>
                              </select>
                            </div>
                          </div>

                          <div className="flex items-center gap-3 bg-cream-dark p-5 border border-sand-border">
                            <input
                              type="checkbox"
                              id="rut-checkbox"
                              checked={formData.rut}
                              onChange={(e) => setFormData({ ...formData, rut: e.target.checked })}
                              className="w-4 h-4 border-sand-border text-craft-accent accent-craft-accent focus:ring-0"
                            />
                            <label htmlFor="rut-checkbox" className="text-xs sm:text-sm text-charcoal-dark/80 font-light cursor-pointer select-none">
                              Jag vill nyttja <strong>RUT-avdraget</strong> (ger 50% rabatt på arbetskostnaden)
                            </label>
                          </div>
                        </div>
                      )}

                      {/* STEP 3: Description */}
                      {step === 3 && (
                        <div>
                          <h3 className="text-xl md:text-2xl font-display font-light text-charcoal-dark mb-6">
                            Berätta mer om <span className="font-semibold text-craft-accent">dina önskemål</span>
                          </h3>
                          <div className="mb-6">
                            <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark/70 mb-2">
                              Beskrivning av uppdraget
                            </label>
                            <textarea
                              rows={5}
                              value={formData.description}
                              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                              placeholder="Ange om du t.ex. har djur hemma, vill ha extra fokus på ugnen eller har känsliga golv."
                              className="w-full bg-cream-base border border-sand-border p-4 text-sm font-light text-charcoal-dark focus:outline-none focus:border-craft-accent transition-colors resize-none"
                            />
                          </div>
                        </div>
                      )}

                      {/* STEP 4: Contact Details */}
                      {step === 4 && (
                        <div>
                          <h3 className="text-xl md:text-2xl font-display font-light text-charcoal-dark mb-6">
                            Var ska vi skicka <span className="font-semibold text-craft-accent">städofferten</span>?
                          </h3>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-6">
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark/70 mb-2">
                                Fullständigt Namn
                              </label>
                              <input
                                type="text"
                                value={formData.name}
                                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                placeholder="Förnamn och efternamn"
                                className="w-full bg-cream-base border border-sand-border p-4 text-sm font-light text-charcoal-dark focus:outline-none focus:border-craft-accent transition-colors"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark/70 mb-2">
                                Telefonnummer
                              </label>
                              <input
                                type="tel"
                                value={formData.phone}
                                onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                placeholder="t.ex. 070-123 45 67"
                                className="w-full bg-cream-base border border-sand-border p-4 text-sm font-light text-charcoal-dark focus:outline-none focus:border-craft-accent transition-colors"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark/70 mb-2">
                                E-postadress
                              </label>
                              <input
                                type="email"
                                value={formData.email}
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                placeholder="t.ex. din.epost@domän.se"
                                className="w-full bg-cream-base border border-sand-border p-4 text-sm font-light text-charcoal-dark focus:outline-none focus:border-craft-accent transition-colors"
                                required
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-semibold uppercase tracking-wider text-charcoal-dark/70 mb-2">
                                Fastighetsadress & Ort (Lund-området)
                              </label>
                              <input
                                type="text"
                                value={formData.address}
                                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                                placeholder="Gata, postnummer och ort"
                                className="w-full bg-cream-base border border-sand-border p-4 text-sm font-light text-charcoal-dark focus:outline-none focus:border-craft-accent transition-colors"
                                required
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Step Navigation Buttons */}
                    <div className="flex justify-between items-center border-t border-sand-border/50 pt-8 mt-12">
                      {step > 1 ? (
                        <button
                          type="button"
                          onClick={handleBack}
                          className="flex items-center gap-2 border border-charcoal-dark/20 text-charcoal-dark text-xs font-semibold uppercase tracking-wider px-5 py-3 transition-colors hover:border-craft-accent hover:text-craft-accent"
                        >
                          <ArrowLeft className="w-4 h-4" />
                          <span>Bakåt</span>
                        </button>
                      ) : (
                        <div />
                      )}

                      {step < 4 ? (
                        <button
                          type="button"
                          onClick={handleNext}
                          disabled={step === 1 && !formData.service}
                          className={`flex items-center gap-2 bg-charcoal-dark text-white text-xs font-semibold uppercase tracking-wider px-6 py-3.5 transition-colors hover:bg-craft-accent ${
                            step === 1 && !formData.service ? "opacity-50 cursor-not-allowed" : ""
                          }`}
                        >
                          <span>Nästa steg</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      ) : (
                        <button
                          type="submit"
                          className="flex items-center gap-2 bg-craft-accent hover:bg-craft-clay text-white text-xs font-semibold uppercase tracking-wider px-8 py-4 shadow-lg shadow-craft-accent/15 transition-all duration-300"
                        >
                          <span>Begär Offert</span>
                          <Send className="w-4 h-4" />
                        </button>
                      )}
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Right Sidebar - USPs (Desktop only) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <div className="bg-charcoal-dark text-white p-8 border border-dark-border flex-1 flex flex-col justify-between relative overflow-hidden">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_bottom_left,rgba(48,125,52,0.06),transparent_50%)] animate-pulse" />
              <div className="relative z-10">
                <h3 className="text-xl font-display font-light mb-8">
                  Våra <span className="font-semibold text-craft-accent">garantier</span>
                </h3>
                
                <div className="flex flex-col gap-8">
                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-charcoal-light border border-dark-border text-craft-accent">
                      <Leaf className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider mb-1">Miljöcertifierad städning</h4>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        Vi städar enbart med skonsamma, Svanenmärkta produkter och biologiskt nedbrytbara medel.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-charcoal-light border border-dark-border text-craft-accent">
                      <Shield className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider mb-1">Trygghet & Ansvarsförsäkrad</h4>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        Vi har full ansvarsförsäkring via Länsförsäkringar och tillämpar säkra nyckelhanteringsrutiner.
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2 bg-charcoal-light border border-dark-border text-craft-accent">
                      <Sparkles className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-xs font-semibold uppercase tracking-wider mb-1">100% Nöjd-kund-garanti</h4>
                      <p className="text-xs text-white/60 font-light leading-relaxed">
                        Skulle du mot förmodan inte vara helt nöjd med städningen, åtgärdar vi det kostnadsfritt inom 48 timmar.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="border-t border-dark-border pt-6 mt-12 relative z-10 text-[11px] text-white/40 font-light">
                * Vi tar hand om ansökan för RUT-avdrag med Skatteverket och drar av rabatten direkt på din städfaktura.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
