"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Search, ChevronDown } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import FloatingSidebar from "@/components/layout/FloatingSidebar";
import products from "@/data/products.json";

function ProductCard({
  name,
  category,
  price,
  currency,
  image,
  badge,
}: (typeof products)[0]) {
  return (
    <div className="group hover:scale-[1.02] transition-transform duration-300">
      <div className="relative bg-gray-100 rounded-xl aspect-square overflow-hidden">
        <Image
          src={image}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 50vw, (max-width: 1280px) 25vw, 280px"
        />
        {badge && (
          <span className="absolute top-3 left-3 z-10 bg-white rounded-full px-3 py-1 text-xs font-medium shadow">
            {badge}
          </span>
        )}
      </div>
      <p className="text-xs text-[var(--text-muted)] mt-3">{category}</p>
      <div className="flex items-center justify-between mt-1">
        <h3 className="font-bold text-sm">{name}</h3>
        <span className="font-bold text-sm">
          {price.toLocaleString()} {currency}
        </span>
      </div>
      <button className="flex items-center gap-1 mt-2 text-sm text-[var(--text-muted)] hover:text-black transition-colors">
        <span>✓</span>
        <span>Add to cart</span>
      </button>
    </div>
  );
}

function Sidebar({ priceMax, setPriceMax }: { priceMax: number; setPriceMax: (v: number) => void }) {
  return (
    <div className="space-y-8">
      <div className="flex items-center gap-2 border-b border-gray-300 pb-2">
        <input
          type="search"
          placeholder="Search products..."
          className="flex-1 text-sm focus:outline-none"
        />
        <Search size={16} className="text-[var(--text-muted)] shrink-0" />
      </div>

      <div>
        <p className="font-semibold text-sm uppercase tracking-wider mb-3">
          Price Filter:
        </p>
        <input
          type="range"
          min={10}
          max={5000}
          value={priceMax}
          onChange={(e) => setPriceMax(Number(e.target.value))}
          className="w-full accent-black"
        />
        <p className="text-xs text-[var(--text-muted)] mt-1">
          10 KES – {priceMax.toLocaleString()} KES
        </p>
        <button className="mt-3 px-4 py-2 bg-black text-white rounded-full text-sm font-medium hover:bg-gray-800 transition-colors">
          Filter →
        </button>
      </div>

      <div>
        <p className="font-semibold text-sm uppercase tracking-wider mb-3">
          Categories:
        </p>
        <ul className="space-y-1">
          {["Digital", "Merch", "All"].map((cat) => (
            <li key={cat}>
              <button className="text-sm text-[var(--text-muted)] hover:text-black transition-colors text-left">
                {cat}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <p className="font-semibold text-sm uppercase tracking-wider mb-3">
          Tags:
        </p>
        <div className="flex flex-wrap gap-2">
          {["Digital", "Merch", "AI", "Books"].map((tag) => (
            <span
              key={tag}
              className="border border-gray-200 rounded-full px-3 py-1 text-xs text-[var(--text-muted)] cursor-pointer hover:border-black transition-colors"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function ShopPage() {
  const [priceMax, setPriceMax] = useState(5000);
  const [filtersOpen, setFiltersOpen] = useState(false);

  return (
    <>
      <Navbar />
      <FloatingSidebar />
      <main>
        {/* Page header */}
        <section className="bg-[#F5F5F0] py-16">
          <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
            <h1 className="font-display font-bold text-4xl md:text-5xl">
              Shop
            </h1>
            <p className="text-sm text-[var(--text-muted)] mt-3">
              <Link href="/" className="hover:underline">
                Home
              </Link>{" "}
              / Shop
            </p>
          </div>
        </section>

        {/* Results bar */}
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-4 flex items-center justify-between border-b border-gray-100">
          <p className="text-sm text-[var(--text-muted)]">
            Showing 1–{products.length} of {products.length} results
          </p>
          <div className="flex items-center gap-2 text-sm border border-gray-200 rounded-full px-4 py-1.5">
            <span>Default sorting</span>
            <span className="text-xs">▾</span>
          </div>
        </div>

        {/* Mobile filters accordion */}
        <div className="lg:hidden max-w-[1280px] mx-auto px-6 border-b border-gray-100">
          <button
            onClick={() => setFiltersOpen((v) => !v)}
            className="flex items-center justify-between w-full py-4 text-sm font-medium"
          >
            <span>Filters</span>
            <ChevronDown
              size={16}
              className={`transition-transform duration-300 ${filtersOpen ? "rotate-180" : ""}`}
            />
          </button>
          {filtersOpen && (
            <div className="pb-6">
              <Sidebar priceMax={priceMax} setPriceMax={setPriceMax} />
            </div>
          )}
        </div>

        {/* Main layout */}
        <div className="max-w-[1280px] mx-auto px-6 lg:px-12 py-8 grid grid-cols-1 lg:grid-cols-[1fr_280px] gap-12">
          {/* Products grid */}
          <div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {products.map((product) => (
                <ProductCard key={product.id} {...product} />
              ))}
            </div>
            <div className="flex items-center gap-3 mt-12 text-sm">
              <span className="underline font-medium">01</span>
              <span className="text-[var(--text-muted)]">|</span>
              <span className="text-[var(--text-muted)] hover:text-black cursor-pointer">
                02
              </span>
              <span className="text-[var(--text-muted)]">&gt;</span>
            </div>
          </div>

          {/* Desktop sidebar */}
          <aside className="hidden lg:block">
            <Sidebar priceMax={priceMax} setPriceMax={setPriceMax} />
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
