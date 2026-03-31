"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function Hero() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = requestAnimationFrame(() => setVisible(true));
    return () => cancelAnimationFrame(t);
  }, []);

  return (
    <section className="relative min-h-screen overflow-hidden bg-gradient-to-br from-gray-900 to-gray-700 flex items-end">
      <div
        className={`relative z-10 px-6 pl-6 md:pl-24 pb-[25vh] md:pb-[33vh] max-w-2xl transition-all duration-700 delay-100 ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
        }`}
      >
        <h1 className="font-display font-bold text-4xl md:text-6xl lg:text-7xl text-white leading-tight">
          Building an AI-Ready Future
        </h1>
        <p className="text-base md:text-lg text-white/90 mt-4 max-w-xl">
          We partner with forward-thinking organizations and professionals to
          navigate the evolving landscape of Artificial Intelligence and digital
          transformation.
        </p>
        <p className="text-sm text-white/70 mt-2">
          AI &amp; Digital Transformation, Simplified. Scalable. Sustainable.
        </p>
        <Link
          href="/services"
          className="inline-block mt-8 px-6 py-3 bg-black text-white text-sm font-medium rounded-full hover:bg-gray-800 transition-colors hover:translate-x-0.5 transition-transform duration-300"
        >
          → Explore Our Services
        </Link>
      </div>
    </section>
  );
}
