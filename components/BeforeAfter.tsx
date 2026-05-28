"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { ChevronsLeftRight } from "lucide-react";

interface BeforeAfterProps {
  beforeImage: string;
  afterImage: string;
  beforeAlt?: string;
  afterAlt?: string;
}

export default function BeforeAfter({
  beforeImage,
  afterImage,
  beforeAlt = "Före städning",
  afterAlt = "Efter städning",
}: BeforeAfterProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const [containerWidth, setContainerWidth] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const dragRectRef = useRef<DOMRect | null>(null);

  useEffect(() => {
    if (!containerRef.current) return;
    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        setContainerWidth(entry.contentRect.width);
      }
    });
    observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  const handleStart = () => {
    if (containerRef.current) {
      dragRectRef.current = containerRef.current.getBoundingClientRect();
    }
    setIsDragging(true);
  };

  const handleMove = (clientX: number) => {
    if (!isDragging || !dragRectRef.current) return;
    const rect = dragRectRef.current;
    const x = clientX - rect.left;
    const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setSliderPosition(percentage);
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    const handleMouseMove = (e: MouseEvent) => handleMove(e.clientX);

    if (isDragging) {
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("mousemove", handleMouseMove);
    }

    return () => {
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, [isDragging]);

  return (
    <div
      ref={containerRef}
      onMouseDown={handleStart}
      onTouchStart={handleStart}
      onTouchMove={handleTouchMove}
      className="relative w-full h-[350px] sm:h-[450px] lg:h-[500px] overflow-hidden select-none cursor-ew-resize border border-sand-border"
    >
      {/* Before Image (Background) */}
      <div className="absolute inset-0 z-0">
        <Image src={beforeImage} fill className="object-cover pointer-events-none" alt={beforeAlt} />
        <div className="absolute top-4 left-4 glassmorphism-dark text-white text-[10px] uppercase tracking-wider px-3 py-1.5 font-semibold">
          Före
        </div>
      </div>

      {/* After Image (Slider foreground with clip-path via width overlay) */}
      <div
        className="absolute inset-y-0 left-0 right-0 z-10 overflow-hidden"
        style={{ width: `${sliderPosition}%`, transition: isDragging ? "none" : "width 0.1s ease-out" }}
      >
        <div
          className="relative h-full"
          style={{ width: containerWidth ? `${containerWidth}px` : "100%" }}
        >
          <Image src={afterImage} fill className="object-cover pointer-events-none" alt={afterAlt} />
          <div className="absolute top-4 right-4 glassmorphism-dark text-white text-[10px] uppercase tracking-wider px-3 py-1.5 font-semibold">
            Efter
          </div>
        </div>
      </div>

      {/* Splitter Line */}
      <div
        className="absolute inset-y-0 z-20 w-[2px] bg-white cursor-ew-resize"
        style={{ left: `${sliderPosition}%`, transition: isDragging ? "none" : "left 0.1s ease-out" }}
      >
        {/* Handle */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white border border-sand-border shadow-lg flex items-center justify-center text-charcoal-dark z-30">
          <ChevronsLeftRight className="w-5 h-5" />
        </div>
      </div>
    </div>
  );
}
