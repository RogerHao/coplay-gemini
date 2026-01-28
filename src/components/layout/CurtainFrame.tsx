"use client";

import { cn } from "@/lib/utils";

interface CurtainFrameProps {
  side: "left" | "right";
  className?: string;
}

export function CurtainFrame({ side, className }: CurtainFrameProps) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute top-0 z-[20] h-full w-12 sm:w-16 md:w-24 lg:w-32",
        side === "left" ? "left-0" : "right-0",
        className
      )}
    >
      {/* Main curtain fabric */}
      <div
        className={cn(
          "absolute inset-0 animate-curtain-sway bg-gradient-to-b from-curtain via-curtain to-curtain-dark",
          side === "left"
            ? "rounded-br-[40%] bg-gradient-to-r from-curtain-dark via-curtain to-curtain"
            : "rounded-bl-[40%] bg-gradient-to-l from-curtain-dark via-curtain to-curtain"
        )}
      />

      {/* Curtain folds - subtle vertical lines */}
      <div className="absolute inset-0 opacity-30">
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className={cn(
              "absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-black/20 to-transparent",
              side === "left"
                ? `left-[${(i + 1) * 20}%]`
                : `right-[${(i + 1) * 20}%]`
            )}
            style={{
              [side]: `${(i + 1) * 20}%`,
            }}
          />
        ))}
      </div>

      {/* Gold trim on inner edge */}
      <div
        className={cn(
          "absolute top-0 h-full w-1 bg-gradient-to-b from-gold via-gold-dark to-gold",
          side === "left" ? "right-0" : "left-0"
        )}
      />

      {/* Curtain tie-back (decorative) */}
      <div
        className={cn(
          "absolute top-1/4 h-8 w-4 rounded-full bg-gold shadow-md",
          side === "left" ? "right-0 translate-x-1/2" : "left-0 -translate-x-1/2"
        )}
      />
    </div>
  );
}
