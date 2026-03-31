import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSidebar from "@/components/layout/FloatingSidebar";
import SectionReveal from "@/components/ui/SectionReveal";

export const metadata: Metadata = {
  title: "Speaking | Noanne Consulting",
  description:
    "Expert-led speaking and facilitation for conferences, organizations, and institutions exploring AI and digital transformation.",
  openGraph: {
    title: "Speaking | Noanne Consulting",
    description:
      "Expert-led speaking and facilitation for conferences, organizations, and institutions exploring AI and digital transformation.",
  },
};

const TOPICS = [
  {
    title: "AI in Africa: Opportunities & Challenges",
    desc: "Exploring the unique landscape of AI adoption across the African continent",
  },
  {
    title: "The Future of Work in the AI Era",
    desc: "How AI is reshaping careers, skills, and workplace dynamics",
  },
  {
    title: "Digital Transformation for Organizations",
    desc: "Strategic approaches to sustainable digital change",
  },
  {
    title: "AI for Youth & Career Growth",
    desc: "Empowering the next generation with AI skills and opportunities",
  },
  {
    title: "Ethical and Responsible AI Adoption",
    desc: "Implementing AI with human values at the center",
  },
];

const SERVICES = [
  {
    title: "MC & Moderation for Tech Events",
    description:
      "Professional, engaging, and insightful facilitation for panels, conferences, and summits.",
  },
  {
    title: "Tech Event Consulting",
    description:
      "Strategic planning and advisory for impactful, well-executed technology events.",
  },
];

export default function SpeakingPage() {
  return (
    <>
      <Navbar />
      <FloatingSidebar />
      <main>
        {/* Header */}
        <section className="bg-[#F5F5F0] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-4">
              Conference Speaker
            </p>
            <h1 className="font-display font-bold text-4xl md:text-5xl leading-tight max-w-2xl">
              Speaking &amp; Engagements
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-muted)] mt-4 max-w-xl leading-relaxed">
              Elevating conversations on AI, innovation, and the future of work.
            </p>
            <p className="text-[var(--text-muted)] mt-4 max-w-2xl leading-relaxed">
              Noanne Consulting offers expert-led speaking and facilitation for
              conferences, organizations, and institutions looking to explore AI
              and digital transformation.
            </p>
          </div>
        </section>

        {/* Topics */}
        <section className="py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <h2 className="font-display font-bold text-3xl mb-2">
              Speaking Topics Include
            </h2>
            <div className="mt-8 divide-y divide-gray-100">
              {TOPICS.map((topic, i) => (
                <SectionReveal key={topic.title} delay={i * 60}>
                  <div className="py-8">
                    <h3 className="font-display font-bold text-lg md:text-xl leading-snug">
                      {topic.title}
                    </h3>
                    <p className="text-[var(--text-muted)] mt-2 text-sm leading-relaxed">
                      {topic.desc}
                    </p>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Services */}
        <section className="bg-[#F5F5F0] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <h2 className="font-display font-bold text-3xl mb-10">Services</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {SERVICES.map((svc, i) => (
                <SectionReveal key={svc.title} delay={i * 100}>
                  <div className="bg-white rounded-xl p-8 hover:shadow-lg hover:scale-[1.02] transition-all duration-300 h-full">
                    <h3 className="font-display font-bold text-xl leading-snug">
                      {svc.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] mt-3 leading-relaxed">
                      {svc.description}
                    </p>
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-1 mt-5 text-sm font-medium hover:underline group"
                    >
                      Learn more
                      <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                        →
                      </span>
                    </Link>
                  </div>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* Booking CTA */}
        <section className="py-16 border-t border-gray-100">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
            <h2 className="font-display font-bold text-3xl">
              Book a Speaking Engagement
            </h2>
            <p className="text-[var(--text-muted)] mt-3">
              Let&apos;s create an impactful experience for your audience
            </p>
            <Link
              href="/contact"
              className="inline-block mt-6 px-8 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
            >
              Get in Touch
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
