import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Headphones } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSidebar from "@/components/layout/FloatingSidebar";
import NewsletterSection from "@/components/ui/NewsletterSection";
import SectionReveal from "@/components/ui/SectionReveal";
import episodes from "@/data/episodes.json";
import blogPosts from "@/data/blog-posts.json";

export const metadata: Metadata = {
  title: "Content & Community | Noanne Consulting",
  description:
    "Explore Africa's AI Generation podcast, the latest blog insights, and community resources on AI and digital transformation.",
  openGraph: {
    title: "Content & Community | Noanne Consulting",
    description:
      "Explore Africa's AI Generation podcast, the latest blog insights, and community resources on AI and digital transformation.",
  },
};

export default function ContentPage() {
  const featured = episodes.find((ep) => ep.featured) ?? episodes[0];
  const featuredEpisodes = episodes.slice(0, 3);

  return (
    <>
      <Navbar />
      <FloatingSidebar />
      <main>
        {/* Page header */}
        <section className="bg-[#F5F5F0] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <h1 className="font-display font-bold text-4xl md:text-5xl">
              Content &amp; Community
            </h1>
            <p className="text-lg md:text-xl mt-3 text-[var(--text-muted)]">
              Shaping Africa&apos;s AI conversation.
            </p>
          </div>
        </section>

        {/* ── Podcast ── */}
        <section className="py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-6">
              Podcast
            </p>

            {/* Feature card */}
            <SectionReveal>
              <div className="bg-black text-white rounded-2xl p-6 md:p-10 flex flex-col md:flex-row gap-8 md:gap-10 items-center mb-16">
                <div className="relative aspect-square w-32 md:w-44 rounded-xl overflow-hidden shrink-0">
                  <Image
                    src={featured.image}
                    alt="Africa's AI Generation"
                    fill
                    className="object-cover"
                    sizes="176px"
                  />
                </div>
                <div className="flex-1">
                  <p className="text-white/50 text-xs uppercase tracking-widest mb-3">
                    Podcast
                  </p>
                  <h2 className="font-display font-bold text-2xl md:text-4xl leading-tight">
                    Africa&apos;s AI Generation
                  </h2>
                  <p className="text-white/70 mt-4 leading-relaxed max-w-lg text-sm md:text-base">
                    A platform for bold conversations on AI innovation,
                    transformation, and opportunity across Africa. Explore
                    insights from industry leaders, innovators, and changemakers
                    shaping the continent&apos;s digital future.
                  </p>
                  <Link
                    href="#episodes"
                    className="inline-block mt-6 px-6 py-3 bg-white text-black rounded-full text-sm font-medium hover:bg-gray-100 transition-colors"
                  >
                    Listen Now
                  </Link>
                </div>
              </div>
            </SectionReveal>

            {/* Featured Episodes */}
            <div id="episodes">
              <h2 className="font-display font-bold text-2xl md:text-3xl mb-8">
                Featured Episodes
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {featuredEpisodes.map((ep, i) => (
                  <SectionReveal key={ep.id} delay={i * 80}>
                    <div className="group cursor-pointer hover:scale-[1.02] transition-transform duration-300">
                      <div className="relative aspect-video rounded-xl overflow-hidden">
                        <Image
                          src={ep.image}
                          alt={ep.title}
                          fill
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                        <div className="absolute top-3 right-3 bg-white rounded-md p-2 shadow-sm">
                          <Headphones size={16} />
                        </div>
                      </div>
                      <p className="text-xs text-[var(--text-muted)] mt-3 uppercase tracking-wider">
                        Episode {ep.episode} &bull; {ep.category}
                      </p>
                      <h3 className="font-display font-bold text-lg mt-1 leading-snug">
                        {ep.title}
                      </h3>
                    </div>
                  </SectionReveal>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── Blog ── */}
        <section className="py-16 bg-[#F5F5F0]">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-3">
              Blog
            </p>
            <div className="flex items-end justify-between mb-4">
              <h2 className="font-display font-bold text-3xl md:text-4xl">
                Blog
              </h2>
              <Link href="#" className="text-sm font-medium hover:underline">
                Read Articles →
              </Link>
            </div>
            <p className="text-[var(--text-muted)] leading-relaxed max-w-2xl mb-12">
              Insights, trends, and practical guides on AI adoption, digital
              transformation, and emerging technologies in Africa.
            </p>

            <div className="divide-y divide-gray-200">
              {blogPosts.map((post, i) => (
                <SectionReveal key={post.id} delay={i * 80}>
                  <article className="py-8">
                    <p className="text-xs text-[var(--text-muted)] mb-2">
                      {post.date}
                    </p>
                    <h3 className="font-display font-bold text-lg md:text-xl leading-snug">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[var(--text-muted)] mt-2 leading-relaxed">
                      {post.excerpt}
                    </p>
                  </article>
                </SectionReveal>
              ))}
            </div>
          </div>
        </section>

        {/* ── Newsletter ── */}
        <NewsletterSection />
      </main>
      <Footer />
    </>
  );
}
