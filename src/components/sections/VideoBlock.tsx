"use client";

import { Play } from "lucide-react";

export default function VideoBlock() {
  return (
    <section className="w-full relative">
      {/* Landscape placeholder */}
      <div className="relative w-full aspect-video bg-gradient-to-br from-gray-800 to-gray-600 overflow-hidden">
        {/* Centered play button */}
        <button
          aria-label="Play podcast video"
          onClick={() => alert("Podcast coming soon")}
          className="absolute inset-0 flex items-center justify-center group"
        >
          <div className="w-20 h-20 rounded-full bg-white/90 flex items-center justify-center shadow-lg group-hover:bg-white transition-colors">
            <Play size={32} className="text-black ml-1" />
          </div>
        </button>
      </div>
    </section>
  );
}
