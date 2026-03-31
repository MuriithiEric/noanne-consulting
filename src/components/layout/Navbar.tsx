"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Search, LayoutGrid, Menu, X } from "lucide-react";
import { clsx } from "clsx";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Speaking", href: "/speaking" },
  { label: "School", href: "/school" },
  { label: "Content", href: "/content" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock body scroll when overlay is open
  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  // Close overlay on route change
  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <header
        className={clsx(
          "sticky top-0 z-50 w-full transition-colors duration-300",
          scrolled || mobileOpen
            ? "bg-white border-b border-gray-200 shadow-sm"
            : "bg-transparent"
        )}
      >
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
          <div className="flex items-center justify-between h-16">
            {/* Wordmark */}
            <Link
              href="/"
              className="font-display font-bold text-xl text-[var(--text-primary)] tracking-tight shrink-0"
            >
              Noanne Consulting
            </Link>

            {/* Center nav links — hidden on mobile */}
            <nav className="hidden md:flex items-center gap-6">
              {NAV_LINKS.map(({ label, href }) => (
                <Link
                  key={href}
                  href={href}
                  className={clsx(
                    "text-sm font-medium transition-colors hover:text-[var(--accent-red)]",
                    pathname === href
                      ? "underline underline-offset-4 text-[var(--text-primary)]"
                      : "text-[var(--text-primary)]"
                  )}
                >
                  {label}
                </Link>
              ))}
            </nav>

            {/* Right icons */}
            <div className="flex items-center gap-3">
              <button
                aria-label="Search"
                className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              >
                <Search size={18} />
              </button>
              <button
                aria-label="Grid menu"
                className="p-2 rounded-full hover:bg-gray-100 transition-colors hidden md:flex"
              >
                <LayoutGrid size={18} />
              </button>
              {/* Hamburger — mobile only */}
              <button
                aria-label={mobileOpen ? "Close menu" : "Open menu"}
                className="p-2 rounded-full hover:bg-gray-100 transition-colors md:hidden"
                onClick={() => setMobileOpen((v) => !v)}
              >
                {mobileOpen ? <X size={20} /> : <Menu size={20} />}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile full-screen overlay */}
      {mobileOpen && (
        <div className="fixed inset-0 z-40 bg-white flex flex-col md:hidden pt-16">
          <nav className="flex flex-col px-6 pt-8 gap-1 flex-1 overflow-y-auto">
            {NAV_LINKS.map(({ label, href }) => (
              <Link
                key={href}
                href={href}
                className={clsx(
                  "py-4 text-2xl font-display font-bold border-b border-gray-100 transition-colors hover:text-[var(--accent-red)]",
                  pathname === href
                    ? "text-[var(--accent-red)]"
                    : "text-[var(--text-primary)]"
                )}
              >
                {label}
              </Link>
            ))}
          </nav>
          <div className="px-6 py-8 text-sm text-[var(--text-muted)]">
            info@noanneconsulting.com
          </div>
        </div>
      )}
    </>
  );
}
