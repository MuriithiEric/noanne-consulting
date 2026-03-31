import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSidebar from "@/components/layout/FloatingSidebar";
import SectionReveal from "@/components/ui/SectionReveal";
import services from "@/data/services.json";

export const metadata: Metadata = {
  title: "Services | Noanne Consulting",
  description:
    "Comprehensive AI and digital transformation services — from training and adoption support to career growth and speaking engagements.",
  openGraph: {
    title: "Services | Noanne Consulting",
    description:
      "Comprehensive AI and digital transformation services — from training and adoption support to career growth and speaking engagements.",
  },
};

export default function ServicesPage() {
  const listed = services.filter((s) => s.id !== "svc-06");

  return (
    <>
      <Navbar />
      <FloatingSidebar />
      <main>
        {/* Page header */}
        <section className="bg-[#F5F5F0] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <h1 className="font-display font-bold text-4xl md:text-5xl">
              Our Services
            </h1>
            <p className="text-[var(--text-muted)] mt-3 max-w-xl leading-relaxed">
              Comprehensive solutions to transform your organization for the AI
              era.
            </p>
          </div>
        </section>

        {/* Services list */}
        <section className="py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <div className="divide-y divide-gray-100">
              {listed.map((svc, i) => (
                <SectionReveal key={svc.id} delay={i * 80}>
                  <div className="py-10 grid grid-cols-1 md:grid-cols-[200px_1fr] gap-4 md:gap-6">
                    <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest pt-1">
                      Service {svc.number}
                    </p>
                    <div>
                      <h2 className="font-display font-bold text-xl md:text-2xl leading-snug">
                        {svc.title}
                      </h2>
                      <p className="text-[var(--text-muted)] mt-3 leading-relaxed max-w-2xl">
                        {svc.description}
                      </p>
                      <Link
                        href={svc.link}
                        className="inline-block mt-4 text-sm font-medium hover:underline group"
                      >
                        <span className="inline-flex items-center gap-1">
                          Learn more
                          <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                            →
                          </span>
                        </span>
                      </Link>
                    </div>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* CTA Banner */}
        <section className="bg-[#F5F5F0] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
            <h2 className="font-display font-bold text-3xl">
              Ready to Get Started?
            </h2>
            <p className="text-[var(--text-muted)] mt-3">
              Let&apos;s discuss how we can help transform your organization
            </p>
            <Link
              href="/contact"
              className="inline-block mt-6 px-8 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
