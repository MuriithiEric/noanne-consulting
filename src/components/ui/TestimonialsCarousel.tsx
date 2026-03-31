"use client";

import { useCallback, useEffect, useState } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import testimonials from "@/data/testimonials.json";

export default function TestimonialsCarousel() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  useEffect(() => {
    if (!emblaApi) return;
    emblaApi.on("select", onSelect);
    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, onSelect]);

  return (
    <div className="relative max-w-2xl mx-auto">
      {/* Viewport */}
      <div className="overflow-hidden" ref={emblaRef}>
        <div className="flex">
          {testimonials.map((t) => (
            <div key={t.id} className="flex-none w-full text-center px-4">
              <div className="relative w-20 h-20 rounded-full overflow-hidden mx-auto mb-6">
                <Image
                  src={t.avatar}
                  alt={t.name}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </div>
              <blockquote className="text-lg italic text-[var(--text-primary)] leading-relaxed">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <p className="font-bold mt-4">{t.name}</p>
              <p className="text-sm text-[var(--text-muted)] mt-1">{t.role}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Prev / Next */}
      <button
        aria-label="Previous testimonial"
        onClick={scrollPrev}
        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-8 p-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
      >
        <ChevronLeft size={18} />
      </button>
      <button
        aria-label="Next testimonial"
        onClick={scrollNext}
        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-8 p-2 rounded-full border border-gray-200 bg-white hover:bg-gray-50 transition-colors"
      >
        <ChevronRight size={18} />
      </button>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            aria-label={`Go to testimonial ${i + 1}`}
            onClick={() => emblaApi?.scrollTo(i)}
            className={`w-2 h-2 rounded-full transition-colors ${
              i === selectedIndex ? "bg-black" : "bg-gray-300"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
