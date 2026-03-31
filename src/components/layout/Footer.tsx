import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-black text-white">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-16">
        {/* Top row */}
        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-10 pb-12 border-b border-gray-800">
          {/* Left */}
          <div className="lg:max-w-xs">
            <p className="font-display font-bold text-xl mb-1">
              Noanne Consulting
            </p>
            <p className="text-[var(--text-muted)] text-sm">
              Building an AI-Ready Future
            </p>
          </div>

          {/* Right — large statement */}
          <div className="lg:max-w-xl">
            <p className="font-display font-bold text-2xl lg:text-3xl leading-snug">
              We collaborate with forward-thinking brands and people; let&apos;s
              build an AI-ready future together.
            </p>
          </div>
        </div>

        {/* Middle row — 3 columns */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 py-12 border-b border-gray-800">
          {/* Contact */}
          <div>
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-2">
              Start a conversation:
            </p>
            <a
              href="mailto:info@noanneconsulting.com"
              className="text-sm hover:text-[var(--accent-red)] transition-colors"
            >
              info@noanneconsulting.com
            </a>
          </div>

          {/* Location */}
          <div>
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-2">
              Find us here:
            </p>
            <p className="text-sm">Nairobi, Kenya</p>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs text-[var(--text-muted)] uppercase tracking-widest mb-2">
              Follow us on:
            </p>
            <div className="flex items-center gap-4">
              <a
                href="https://linkedin.com/company/noanneconsulting"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-[var(--accent-red)] transition-colors"
              >
                {/* LinkedIn icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
                  <rect x="2" y="9" width="4" height="12" />
                  <circle cx="4" cy="4" r="2" />
                </svg>
              </a>
              <a
                href="https://twitter.com/noanneconsultingke"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Twitter / X"
                className="hover:text-[var(--accent-red)] transition-colors"
              >
                {/* Twitter / X icon */}
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom row */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 pt-6">
          <div className="flex items-center gap-4 text-xs text-[var(--text-muted)]">
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms &amp; Conditions
            </Link>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy Policy
            </Link>
          </div>
          <p className="text-xs text-[var(--text-muted)]">
            &copy; 2026 Noanne Consulting. All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
