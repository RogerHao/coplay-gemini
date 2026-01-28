"use client";

import { cn } from "@/lib/utils";

interface HeaderValanceProps {
  className?: string;
}

export function HeaderValance({ className }: HeaderValanceProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute left-0 right-0 top-0 z-[25]",
        className
      )}
    >
      {/* Safe area fill for iOS notch */}
      <div
        className="bg-curtain-dark"
        style={{ height: "env(safe-area-inset-top)" }}
      />

      {/* Main valance */}
      <div className="relative h-8 w-full bg-gradient-to-b from-curtain-dark to-curtain sm:h-10 md:h-12">
        {/* Gold trim top edge */}
        <div className="absolute left-0 right-0 top-0 h-1 bg-gradient-to-r from-gold via-gold-dark to-gold" />

        {/* Decorative scalloped bottom edge */}
        <svg
          className="absolute -bottom-3 left-0 right-0 h-4 w-full sm:-bottom-4 sm:h-5 md:-bottom-5 md:h-6"
          viewBox="0 0 100 10"
          preserveAspectRatio="none"
        >
          <path
            d="M0,0 Q5,10 10,0 Q15,10 20,0 Q25,10 30,0 Q35,10 40,0 Q45,10 50,0 Q55,10 60,0 Q65,10 70,0 Q75,10 80,0 Q85,10 90,0 Q95,10 100,0 L100,0 L0,0 Z"
            className="fill-curtain"
          />
          {/* Gold trim on scallop edge */}
          <path
            d="M0,0 Q5,10 10,0 Q15,10 20,0 Q25,10 30,0 Q35,10 40,0 Q45,10 50,0 Q55,10 60,0 Q65,10 70,0 Q75,10 80,0 Q85,10 90,0 Q95,10 100,0"
            className="fill-none stroke-gold stroke-[0.5]"
          />
        </svg>

        {/* Center gold ornament */}
        <div className="absolute left-1/2 top-full -translate-x-1/2 -translate-y-1/2">
          <div className="h-6 w-6 rounded-full bg-gradient-to-br from-gold via-gold-dark to-gold shadow-md sm:h-8 sm:w-8 md:h-10 md:w-10" />
        </div>
      </div>
    </div>
  );
}
