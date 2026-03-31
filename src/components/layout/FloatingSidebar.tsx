"use client";

import { Target, ShoppingCart } from "lucide-react";

export default function FloatingSidebar() {
  return (
    <div className="hidden lg:flex flex-col fixed right-0 top-1/2 -translate-y-1/2 z-50">
      {/* Related */}
      <button
        aria-label="Related"
        className="flex items-center gap-2 bg-[#E8192C] text-white px-3 py-2 text-xs font-medium uppercase tracking-wider hover:bg-[#c9152a] transition-colors"
      >
        <Target size={14} />
        <span>Related</span>
      </button>

      {/* Buy Now */}
      <button
        aria-label="Buy Now"
        className="flex items-center gap-2 bg-white text-gray-800 border border-gray-200 px-3 py-2 text-xs font-medium uppercase tracking-wider hover:bg-gray-50 transition-colors"
      >
        <ShoppingCart size={14} />
        <span>Buy Now</span>
      </button>
    </div>
  );
}
