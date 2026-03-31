"use client";

import { useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSidebar from "@/components/layout/FloatingSidebar";

export default function ContactPage() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    alert("Message sent!");
    setForm({ name: "", email: "", subject: "", message: "" });
  }

  return (
    <>
      <Navbar />
      <FloatingSidebar />
      <main>
        {/* Page header */}
        <section className="bg-[#F5F5F0] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <h1 className="font-display font-bold text-5xl leading-tight max-w-2xl">
              Let&apos;s Build the Future Together
            </h1>
            <p className="text-[var(--text-muted)] mt-4 max-w-xl leading-relaxed">
              Ready to transform your organization or career with AI?
            </p>
            <p className="text-[var(--text-muted)] mt-1">
              We&apos;d love to hear from you.
            </p>
          </div>
        </section>

        {/* 2-col: details left, form right */}
        <section className="py-20">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12 grid grid-cols-1 md:grid-cols-2 gap-16">
            {/* Left — contact details */}
            <div className="space-y-8">
              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">
                  Email
                </p>
                <a
                  href="mailto:info@noanneconsulting.com"
                  className="font-medium hover:underline"
                >
                  info@noanneconsulting.com
                </a>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">
                  Social
                </p>
                <p className="font-medium">@noanneconsultingke</p>
              </div>

              <div>
                <p className="text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">
                  Website
                </p>
                <p className="font-medium">noanneconsulting.com</p>
              </div>
            </div>

            {/* Right — form */}
            <div>
              <h2 className="font-display font-bold text-2xl mb-6">
                Send Us a Message
              </h2>
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Your name"
                    required
                    value={form.name}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-black transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    placeholder="your@email.com"
                    required
                    value={form.email}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-black transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    name="subject"
                    placeholder="What can we help you with?"
                    value={form.subject}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-black transition-colors text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-widest text-[var(--text-muted)] mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Tell us more about your needs..."
                    required
                    rows={6}
                    value={form.message}
                    onChange={handleChange}
                    className="border border-gray-200 rounded-xl px-4 py-3 w-full focus:outline-none focus:border-black transition-colors text-sm resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="px-8 py-3 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors"
                >
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
