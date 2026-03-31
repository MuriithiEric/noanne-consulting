"use client";

import { useState } from "react";

export default function NewsletterSection() {
  const [email, setEmail] = useState("");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Thank you for subscribing!");
    setEmail("");
  }

  return (
    <section className="bg-[#F5F5F0] py-16">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 text-center">
        <h2 className="font-display font-bold text-4xl">
          Stay Ahead with Curated AI Insights
        </h2>
        <p className="mt-4 text-[var(--text-muted)] max-w-xl mx-auto leading-relaxed">
          Subscribe for weekly insights on AI trends, digital transformation
          strategies, and exclusive content.
        </p>
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-8"
        >
          <input
            type="email"
            required
            placeholder="Your email address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border border-gray-300 rounded-full px-6 py-3 w-80 focus:outline-none focus:border-black transition-colors"
          />
          <button
            type="submit"
            className="px-6 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors shrink-0"
          >
            Subscribe Now →
          </button>
        </form>
      </div>
    </section>
  );
}
