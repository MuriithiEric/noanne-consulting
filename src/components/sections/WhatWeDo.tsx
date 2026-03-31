import Image from "next/image";
import Link from "next/link";
import services from "@/data/services.json";

export default function WhatWeDo() {
  const pills = services.slice(0, 5);

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left */}
          <div>
            <h2 className="font-display font-bold text-5xl leading-tight">
              What We Do
            </h2>
            <p className="mt-4 text-[var(--text-muted)] leading-relaxed">
              We deliver comprehensive, future-focused solutions designed to help
              you adopt, integrate, and maximize AI across your organization and
              career.
            </p>

            <div className="flex flex-wrap gap-2 mt-6">
              {pills.map((svc) => (
                <span
                  key={svc.id}
                  className="border border-gray-300 rounded-full px-3 py-1 text-sm"
                >
                  {svc.title}
                </span>
              ))}
            </div>

            <Link
              href="/services"
              className="inline-flex items-center gap-1 mt-6 text-sm font-medium hover:underline"
            >
              Explore Our Services →
            </Link>
          </div>

          {/* Right — tall image */}
          <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
            <Image
              src="/images/services/training.jpg"
              alt="What we do"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
