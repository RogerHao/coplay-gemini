"use client";

import { cn } from "@/lib/utils";

interface StageFloorProps {
  className?: string;
}

export function StageFloor({ className }: StageFloorProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute bottom-0 left-0 right-0 z-[5] h-16 sm:h-20 md:h-24",
        className
      )}
    >
      {/* Wood grain base */}
      <div className="absolute inset-0 bg-gradient-to-t from-wood-dark via-wood to-wood/80" />

      {/* Wood plank lines */}
      <div className="absolute inset-0 opacity-20">
        {[...Array(8)].map((_, i) => (
          <div
            key={i}
            className="absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-black/30 to-transparent"
            style={{ left: `${(i + 1) * 12.5}%` }}
          />
        ))}
      </div>

      {/* Stage edge highlight */}
      <div className="absolute left-0 right-0 top-0 h-2 bg-gradient-to-b from-gold/40 to-transparent" />

      {/* Floor reflection/shine */}
      <div className="absolute inset-x-0 top-2 h-4 bg-gradient-to-b from-white/10 to-transparent" />

      {/* Safe area padding at bottom */}
      <div
        className="absolute bottom-0 left-0 right-0 bg-wood-dark"
        style={{ height: "env(safe-area-inset-bottom)" }}
      />
    </div>
  );
}
