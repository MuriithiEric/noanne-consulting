import type { Metadata } from "next";
import Link from "next/link";
import { Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSidebar from "@/components/layout/FloatingSidebar";
import SectionReveal from "@/components/ui/SectionReveal";

export const metadata: Metadata = {
  title: "Learn | Noanne Consulting",
  description:
    "Practical AI learning tracks for professionals, teams, and institutions — from AI Foundations to Digital Communication Strategy.",
  openGraph: {
    title: "Learn | Noanne Consulting",
    description:
      "Practical AI learning tracks for professionals, teams, and institutions — from AI Foundations to Digital Communication Strategy.",
  },
};

const TRACKS = [
  {
    number: "01",
    title: "AI Foundations",
    description:
      "Build a strong understanding of AI, key concepts, and real-world applications across industries.",
    items: [
      "Short course: AI Basics",
      "Workshop: AI in Practice",
      "Certification: AI Fundamentals",
    ],
  },
  {
    number: "02",
    title: "AI for Professionals",
    description:
      "Learn how to integrate AI into your daily workflows to increase productivity and decision-making.",
    items: [
      "Short course: AI Productivity Tools",
      "Workshop: AI Workflow Design",
      "Certification: Professional AI User",
    ],
  },
  {
    number: "03",
    title: "AI for Educators & Institutions",
    description:
      "Equip educators and institutions with the tools to teach, adopt, and integrate AI in learning environments.",
    items: [
      "Short course: Teaching with AI",
      "Workshop: AI Curriculum Design",
      "Certification: AI Educator",
    ],
  },
  {
    number: "04",
    title: "Digital & Communication Strategy",
    description:
      "Master digital communication, storytelling, and audience engagement in an AI-powered world.",
    items: [
      "Short course: Digital Storytelling",
      "Workshop: AI Content Strategy",
      "Certification: Digital Communicator",
    ],
  },
];

const HOW_STEPS = [
  {
    number: "01",
    title: "Choose Your Program",
    description:
      "Select the track that matches your goals and current skill level.",
  },
  {
    number: "02",
    title: "Learn at Your Pace",
    description:
      "Access online materials, workshops, and resources on your schedule.",
  },
  {
    number: "03",
    title: "Apply in Real-Time",
    description:
      "Practice with hands-on projects and real-world case studies.",
  },
  {
    number: "04",
    title: "Earn Certification",
    description:
      "Complete your program and receive a recognised certificate of completion.",
  },
];

function TrackCard({ number, title, description, items }: (typeof TRACKS)[0]) {
  return (
    <div className="border border-gray-200 rounded-xl p-6 hover:shadow-lg hover:scale-[1.02] transition-all duration-300">
      <p className="text-xs text-[var(--text-muted)] uppercase tracking-wider mb-2">
        Track {number}
      </p>
      <h3 className="font-display font-bold text-xl leading-snug">{title}</h3>
      <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
        {description}
      </p>
      <ul className="mt-4 space-y-2">
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2 text-sm">
            <Check size={14} className="text-[var(--text-muted)] shrink-0" />
            {item}
          </li>
        ))}
      </ul>
      <Link
        href="/contact"
        className="inline-flex items-center gap-1 mt-5 text-sm font-medium hover:underline group"
      >
        Enrol now
        <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
          →
        </span>
      </Link>
    </div>
  );
}

export default function SchoolPage() {
  return (
    <>
      <Navbar />
      <FloatingSidebar />
      <main>
        {/* Page header */}
        <section className="bg-[#F5F5F0] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <h1 className="font-display font-bold text-4xl md:text-5xl">
              Learn
            </h1>
            <p className="text-lg md:text-xl font-medium mt-3">
              Practical AI Skills for the Future of Work
            </p>
            <p className="text-sm text-[var(--text-muted)] mt-3 max-w-xl leading-relaxed">
              Our learning programs are designed for professionals, teams, and
              institutions ready to build real AI capability — not just
              awareness. Choose your track and start your AI journey today.
            </p>
          </div>
        </section>

        {/* Learning Tracks */}
        <section className="py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {TRACKS.map((track, i) => (
                <SectionReveal key={track.number} delay={i * 80}>
                  <TrackCard {...track} />
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="bg-[#F5F5F0] py-16">
          <SectionReveal>
            <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
              <h2 className="font-display font-bold text-4xl mb-10">
                How It Works
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {HOW_STEPS.map((step) => (
                  <div key={step.number}>
                    <p className="text-4xl font-bold text-[var(--text-muted)]">
                      {step.number}
                    </p>
                    <p className="font-bold mt-2">{step.title}</p>
                    <p className="text-sm text-[var(--text-muted)] mt-1 leading-relaxed">
                      {step.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </SectionReveal>
        </section>

        {/* CTA Banner */}
        <section className="py-12 border-t border-gray-200">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 flex flex-col sm:flex-row items-center justify-between gap-6">
            <p className="font-display font-bold text-xl md:text-2xl">
              Custom Training Programs for Your Team
            </p>
            <Link
              href="/contact"
              className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors shrink-0"
            >
              Request a Custom Program →
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
