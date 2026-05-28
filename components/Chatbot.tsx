"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageSquare, X, Send, Sparkles } from "lucide-react";

interface Message {
  sender: "bot" | "user";
  text: string;
  options?: { label: string; value: string }[];
  inputRequired?: "text" | "tel" | "email";
  field?: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [isTyping, setIsTyping] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [leadData, setLeadData] = useState<Record<string, string>>({});
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const steps: Record<string, (data: Record<string, string>) => Message> = {
    welcome: () => ({
      sender: "bot",
      text: "Hej! Välkommen till Städhjälpen i Lund. Vad kan vi hjälpa dig med för städning idag?",
      options: [
        { label: "Veckostädning (Hemstäd)", value: "Hemstädning" },
        { label: "Flyttstädning", value: "Flyttstädning" },
        { label: "Kontorsstädning", value: "Kontorsstädning" },
        { label: "Fönsterputsning", value: "Fönsterputsning" },
      ],
    }),
    size: (data) => ({
      sender: "bot",
      text: `Vad trevligt! Hur stor yta (ungefärligt antal kvadratmeter) handlar det om för din ${data.serviceType}?`,
      options: [
        { label: "Under 50 kvm", value: "Under 50 kvm" },
        { label: "50 - 90 kvm", value: "50 - 90 kvm" },
        { label: "90 - 150 kvm", value: "90 - 150 kvm" },
        { label: "Över 150 kvm", value: "Över 150 kvm" },
      ],
    }),
    frequency: () => ({
      sender: "bot",
      text: "Hur ofta önskar du att vi städar?",
      options: [
        { label: "Varje vecka", value: "Varje vecka" },
        { label: "Varannan vecka", value: "Varannan vecka" },
        { label: "Enstaka tillfälle", value: "Enstaka tillfälle" },
      ],
    }),
    askName: () => ({
      sender: "bot",
      text: "Tack! För att kunna skicka en offert behöver jag ditt namn. Vad heter du?",
      inputRequired: "text",
      field: "name",
    }),
    askPhone: () => ({
      sender: "bot",
      text: "Tack! Vilket telefonnummer kan vi ringa dig på?",
      inputRequired: "tel",
      field: "phone",
    }),
    askEmail: () => ({
      sender: "bot",
      text: "Och till sist, vilken är din e-postadress?",
      inputRequired: "email",
      field: "email",
    }),
    thanks: (data) => ({
      sender: "bot",
      text: `Stort tack, ${data.name}! Vi har sparat dina önskemål. En av våra städspecialister i Lund kommer att kontakta dig på ${data.phone} eller via e-post (${data.email}) inom kort med en offert!`,
    }),
  };

  const triggerBotResponse = (nextStepKey: string, currentData: Record<string, string>) => {
    setIsTyping(true);
    setTimeout(() => {
      setIsTyping(false);
      const getMsg = steps[nextStepKey];
      if (getMsg) {
        setMessages((prev) => [...prev, getMsg(currentData)]);
      }
    }, 1000);
  };

  useEffect(() => {
    if (isOpen && messages.length === 0) {
      triggerBotResponse("welcome", {});
    }
  }, [isOpen, messages.length]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const handleOptionClick = (option: { label: string; value: string }) => {
    const userMsg: Message = { sender: "user", text: option.label };
    setMessages((prev) => [...prev, userMsg]);

    const updatedData = { ...leadData };
    let nextStep = "";

    if (messages.length === 1) {
      updatedData.serviceType = option.value;
      nextStep = "size";
    } else if (messages.length === 3) {
      updatedData.size = option.value;
      nextStep = "frequency";
    } else if (messages.length === 5) {
      updatedData.frequency = option.value;
      nextStep = "askName";
    }

    setLeadData(updatedData);
    triggerBotResponse(nextStep, updatedData);
  };

  const handleTextInputSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim()) return;

    const text = inputValue.trim();
    setInputValue("");

    const userMsg: Message = { sender: "user", text };
    setMessages((prev) => [...prev, userMsg]);

    const lastBotMsg = [...messages].reverse().find((m) => m.sender === "bot" && m.inputRequired);
    const updatedData = { ...leadData };
    let nextStep = "";

    if (lastBotMsg && lastBotMsg.field) {
      updatedData[lastBotMsg.field] = text;
    }
    setLeadData(updatedData);

    if (lastBotMsg?.field === "name") {
      nextStep = "askPhone";
    } else if (lastBotMsg?.field === "phone") {
      nextStep = "askEmail";
    } else if (lastBotMsg?.field === "email") {
      nextStep = "thanks";
    }

    triggerBotResponse(nextStep, updatedData);
  };

  const activeInputMsg = [...messages].reverse().find((m) => m.sender === "bot" && m.inputRequired);

  return (
    <>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-[99] w-14 h-14 bg-craft-accent text-white flex items-center justify-center shadow-2xl transition-transform hover:scale-105"
        style={{ borderRadius: "50%" }}
        aria-label="Öppna chatt"
      >
        <AnimatePresence mode="wait">
          {isOpen ? (
            <motion.div
              key="close"
              initial={{ rotate: -45, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 45, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <X className="w-6 h-6" />
            </motion.div>
          ) : (
            <motion.div
              key="open"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <MessageSquare className="w-6 h-6" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 50, scale: 0.95 }}
            transition={{ type: "spring", damping: 25, stiffness: 220 }}
            className="fixed bottom-24 right-6 z-[99] w-[350px] sm:w-[380px] h-[500px] bg-cream-base border border-sand-border shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Header */}
            <div className="bg-charcoal-dark text-white p-4 flex items-center justify-between border-b border-dark-border">
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 bg-craft-accent flex items-center justify-center font-display font-semibold text-sm rounded-full">
                  SH
                </div>
                <div>
                  <h4 className="text-xs font-semibold uppercase tracking-wider">Städhjälpen Assistans</h4>
                  <div className="flex items-center gap-1.5 mt-0.5">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-[10px] text-white/50 font-light">Online & redo</span>
                  </div>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="text-white/60 hover:text-white transition-colors">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Conversation Messages */}
            <div className="flex-1 p-4 overflow-y-auto space-y-4 no-scrollbar">
              {messages.map((m, idx) => (
                <div key={idx} className={`flex ${m.sender === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] p-4 text-xs font-light leading-relaxed ${
                      m.sender === "user"
                        ? "bg-charcoal-dark text-white"
                        : "bg-white border border-sand-border text-charcoal-dark"
                    }`}
                  >
                    {m.text}

                    {m.options && (
                      <div className="mt-4 flex flex-col gap-2">
                        {m.options.map((opt) => (
                          <button
                            key={opt.value}
                            onClick={() => handleOptionClick(opt)}
                            className="bg-cream-dark hover:bg-craft-accent hover:text-white border border-sand-border/50 text-charcoal-dark p-2.5 text-left text-[11px] font-semibold tracking-wide transition-colors duration-200"
                          >
                            {opt.label}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {isTyping && (
                <div className="flex justify-start">
                  <div className="bg-white border border-sand-border p-4 flex gap-1 items-center">
                    <span className="w-1.5 h-1.5 bg-craft-accent rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <span className="w-1.5 h-1.5 bg-craft-accent rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <span className="w-1.5 h-1.5 bg-craft-accent rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* User Input Bar */}
            {activeInputMsg ? (
              <form onSubmit={handleTextInputSubmit} className="p-3 bg-white border-t border-sand-border flex gap-2">
                <input
                  type={activeInputMsg.inputRequired}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={`Skriv in ditt ${activeInputMsg.field === "name" ? "namn" : activeInputMsg.field === "phone" ? "telefonnummer" : "e-post"}...`}
                  className="flex-1 bg-cream-base border border-sand-border px-3 py-2 text-xs font-light focus:outline-none focus:border-craft-accent"
                  required
                />
                <button
                  type="submit"
                  className="bg-charcoal-dark hover:bg-craft-accent text-white p-2.5 transition-colors duration-200"
                >
                  <Send className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="p-3 bg-cream-dark border-t border-sand-border text-center text-[10px] text-charcoal-dark/40 font-light flex items-center justify-center gap-1">
                <Sparkles className="w-3.5 h-3.5 text-craft-accent" />
                <span>Städhjälpen i Lund – Offert robot</span>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
