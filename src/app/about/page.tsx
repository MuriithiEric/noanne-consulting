import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSidebar from "@/components/layout/FloatingSidebar";
import VideoBlock from "@/components/sections/VideoBlock";
import TestimonialsCarousel from "@/components/ui/TestimonialsCarousel";
import SectionReveal from "@/components/ui/SectionReveal";

export const metadata: Metadata = {
  title: "About | Noanne Consulting",
  description:
    "Learn about Noanne Consulting — a forward-looking AI and digital transformation advisory firm founded by Noanne Ndombi.",
  openGraph: {
    title: "About | Noanne Consulting",
    description:
      "Learn about Noanne Consulting — a forward-looking AI and digital transformation advisory firm founded by Noanne Ndombi.",
  },
};

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <FloatingSidebar />
      <main>
        {/* 1 — Banner hero */}
        <section className="relative w-full aspect-video bg-gradient-to-br from-gray-900 to-gray-700 flex items-center justify-center">
          <div className="text-center z-10 px-6">
            <h1 className="font-display font-bold text-4xl md:text-5xl text-white">
              About Noanne Consulting
            </h1>
            <p className="text-white/80 mt-3 text-base md:text-lg max-w-xl mx-auto">
              Noanne Consulting is a forward-looking consultancy dedicated to
              helping organizations and individuals transition into an AI-powered
              future with clarity and confidence.
            </p>
          </div>
        </section>

        {/* 2 — About body + sidebar */}
        <section className="py-16 border-b border-gray-100">
          <SectionReveal>
            <div className="max-w-[1280px] mx-auto px-6 lg:px-12 grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-16">
              {/* Main body */}
              <div className="space-y-5 text-[var(--text-muted)] leading-relaxed">
                <p>
                  Noanne Consulting is a forward-looking consultancy dedicated
                  to helping organizations and individuals transition into an
                  AI-powered future with clarity and confidence.
                </p>
                <p>
                  Founded by{" "}
                  <span className="text-[var(--text-primary)] font-medium">
                    Noanne Ndombi
                  </span>
                  , an AI &amp; Digital Transformation Coach, Communications
                  Specialist and Digital Transformation Strategist, the firm
                  sits at the intersection of technology, communication, and
                  education.
                </p>
                <p>
                  We understand that AI is not just a tool — it is a shift in
                  how we work, think, and create value. Our role is to make that
                  shift accessible, ethical, and impactful.
                </p>
                <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] pt-2">
                  Professional
                </p>
              </div>

              {/* Sidebar — Mission, Vision, Approach */}
              <div className="space-y-10">
                <div>
                  <h2 className="font-display font-bold text-xl mb-3">
                    Our Mission
                  </h2>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    To equip organizations and individuals with the knowledge,
                    tools, and strategies needed to thrive in the AI era.
                  </p>
                </div>

                <div>
                  <h2 className="font-display font-bold text-xl mb-3">
                    Our Vision
                  </h2>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    To build an AI-ready Africa where innovation, opportunity,
                    and digital transformation are accessible to all.
                  </p>
                </div>

                <div>
                  <h2 className="font-display font-bold text-xl mb-3">
                    Our Approach
                  </h2>
                  <p className="text-sm text-[var(--text-muted)] mb-3">
                    We believe in:
                  </p>
                  <ul className="space-y-2">
                    {[
                      "Clarity over complexity",
                      "Practical implementation over theory",
                      "Human-centered technology adoption",
                      "Sustainable, scalable transformation",
                    ].map((belief) => (
                      <li
                        key={belief}
                        className="flex items-start gap-2 text-sm text-[var(--text-muted)]"
                      >
                        <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[var(--text-muted)] shrink-0" />
                        {belief}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* 3 — Testimonials */}
        <section className="py-20 bg-[#F5F5F0]">
          <SectionReveal>
            <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
              <h2 className="font-display font-bold text-4xl text-center mb-12">
                What People Say
              </h2>
              <TestimonialsCarousel />
            </div>
          </SectionReveal>
        </section>

        {/* 4 — VideoBlock */}
        <section className="py-16 border-t border-gray-100">
          <SectionReveal>
            <div className="max-w-[1280px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="font-display font-bold text-4xl mb-6">
                  See Us in Action
                </h2>
                <p className="text-[var(--text-muted)] leading-relaxed">
                  Watch how Noanne Consulting is shaping the AI conversation
                  across Africa — through workshops, speaking engagements, and
                  community-led learning.
                </p>
              </div>
              <div className="rounded-xl overflow-hidden">
                <VideoBlock />
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* 5 — CTA Banner */}
        <section className="bg-[#F5F5F0] py-12 border-t border-gray-200">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="font-display font-bold text-2xl">
              Partner with Noanne Consulting
            </p>
            <Link
              href="/contact"
              className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors shrink-0"
            >
              Get in Touch →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
