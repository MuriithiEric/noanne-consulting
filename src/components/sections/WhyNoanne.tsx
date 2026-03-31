"use client";

import { useState, useCallback } from "react";
import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import Link from "next/link";
import { Lightbulb } from "lucide-react";

const CARDS = [
  {
    title: "Clarity over complexity",
    desc: "We make AI understandable and actionable for every level of your organization.",
    image: "/images/services/training.jpg",
    category: "Approach",
  },
  {
    title: "Practical implementation",
    desc: "Every solution is grounded in real-world application, not just theory.",
    image: "/images/services/integration.jpg",
    category: "Methodology",
  },
  {
    title: "Human-centered adoption",
    desc: "Technology serves people. We ensure AI enhances human potential.",
    image: "/images/services/career.jpg",
    category: "Philosophy",
  },
  {
    title: "Sustainable transformation",
    desc: "We build systems and capabilities that grow with your organization.",
    image: "/images/services/communication.jpg",
    category: "Vision",
  },
];

export default function WhyNoanne() {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaRef, emblaApi] = useEmblaCarousel({
    loop: false,
    slidesToScroll: 1,
    breakpoints: {
      "(min-width: 768px)": { slidesToScroll: 1 },
    },
  });

  const onSelect = useCallback(() => {
    if (!emblaApi) return;
    setSelectedIndex(emblaApi.selectedScrollSnap());
  }, [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
      setSelectedIndex(index);
    },
    [emblaApi]
  );

  return (
    <section className="bg-[#F5F5F0] py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <h2 className="font-display font-bold text-5xl leading-tight">
          Why Noanne Consulting:
        </h2>
        <p className="mt-4 text-[var(--text-muted)] max-w-xl leading-relaxed">
          We bring clarity, practicality, and a human-centered approach to every
          AI engagement — so your organization can transform with confidence.
        </p>

        {/* Carousel */}
        <div className="mt-10 overflow-hidden" ref={emblaRef}>
          <div className="flex gap-6">
            {CARDS.map((card, i) => (
              <div
                key={i}
                className="flex-none w-full md:w-[calc(33.333%-16px)] bg-white rounded-xl overflow-hidden"
              >
                {/* Card image */}
                <div className="relative aspect-[3/4] rounded-t-xl overflow-hidden">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 33vw"
                  />
                  {/* Badge */}
                  <div className="absolute top-3 right-3 bg-white rounded-md p-2 shadow-sm">
                    <Lightbulb size={16} />
                  </div>
                </div>

                {/* Card content */}
                <div className="p-5">
                  <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider">
                    {card.category}
                  </p>
                  <h3 className="font-display font-bold text-lg mt-1 leading-snug">
                    {card.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                    {card.desc}
                  </p>
                  <Link
                    href="/about"
                    className="inline-block mt-3 text-sm font-medium hover:underline"
                  >
                    Learn more →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dot pagination */}
        <div className="flex justify-center gap-2 mt-8">
          {CARDS.map((_, i) => (
            <button
              key={i}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => scrollTo(i)}
              className={`w-2 h-2 rounded-full transition-colors ${
                i === selectedIndex ? "bg-black" : "bg-gray-300"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
