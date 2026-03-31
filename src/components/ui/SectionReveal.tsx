"use client";

import { useInView } from "@/hooks/useInView";

export default function SectionReveal({
  children,
  className,
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, inView } = useInView();

  return (
    <div
      ref={ref}
      className={`${className ?? ""} ${inView ? "animate-in" : "section-hidden"}`}
      style={delay && inView ? { animationDelay: `${delay}ms` } : undefined}
    >
      {children}
    </div>
  );
}
