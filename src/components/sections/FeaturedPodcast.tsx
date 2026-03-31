"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Play, Pause, RotateCcw, RotateCw, Volume2 } from "lucide-react";
import episodes from "@/data/episodes.json";

export default function FeaturedPodcast() {
  const [playing, setPlaying] = useState(false);

  const featured = episodes.find((ep) => ep.featured) ?? episodes[0];

  return (
    <section className="bg-white py-20">
      <div className="max-w-[1280px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left — episode image */}
          <div className="relative aspect-square rounded-xl overflow-hidden max-w-sm w-full">
            <Image
              src={featured.image}
              alt={featured.title}
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 384px"
            />
          </div>

          {/* Right — content */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-[var(--text-muted)]">
                Africa&apos;s AI Generation &bull; Latest Episode
              </span>
              <Link
                href="/content"
                className="text-sm font-medium hover:underline"
              >
                Episode page →
              </Link>
            </div>

            <h2 className="font-display font-bold text-3xl leading-tight">
              {featured.title}
            </h2>

            <p className="text-sm text-[var(--text-muted)] mt-2">
              Episode {featured.episode} &bull; {featured.category} &bull;{" "}
              {featured.duration}
            </p>

            {/* Audio player UI */}
            <div className="mt-6 space-y-4">
              {/* Controls row */}
              <div className="flex items-center gap-4">
                {/* Rewind 10 */}
                <button
                  aria-label="Rewind 10 seconds"
                  className="flex flex-col items-center gap-0.5 text-[var(--text-muted)] hover:text-black transition-colors"
                >
                  <RotateCcw size={20} />
                  <span className="text-[10px]">10s</span>
                </button>

                {/* Play / Pause */}
                <button
                  aria-label={playing ? "Pause" : "Play"}
                  onClick={() => setPlaying((v) => !v)}
                  className="w-16 h-16 rounded-full border-2 border-black flex items-center justify-center hover:bg-black hover:text-white transition-colors"
                >
                  {playing ? <Pause size={24} /> : <Play size={24} />}
                </button>

                {/* Forward 10 */}
                <button
                  aria-label="Forward 10 seconds"
                  className="flex flex-col items-center gap-0.5 text-[var(--text-muted)] hover:text-black transition-colors"
                >
                  <RotateCw size={20} />
                  <span className="text-[10px]">10s</span>
                </button>

                {/* Volume */}
                <button
                  aria-label="Volume"
                  className="ml-auto text-[var(--text-muted)] hover:text-black transition-colors"
                >
                  <Volume2 size={20} />
                </button>
              </div>

              {/* Progress bar */}
              <div className="w-full h-0.5 bg-gray-200 rounded-full">
                <div className="h-full w-0 bg-black rounded-full" />
              </div>

              {/* Timestamp */}
              <p className="text-sm text-[var(--text-muted)]">00:00 / 00:00</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
