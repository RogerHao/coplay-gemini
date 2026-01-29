"use client";

import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface Star {
  id: number;
  x: number;
  y: number;
  size: number;
  delay: number;
  duration: number;
}

interface StarDecorationProps {
  count?: number;
  className?: string;
}

// Seeded random for consistent star positions
function seededRandom(seed: number): number {
  const x = Math.sin(seed * 9999) * 10000;
  return x - Math.floor(x);
}

function generateStars(count: number): Star[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: seededRandom(i * 3 + 1) * 100,
    y: seededRandom(i * 3 + 2) * 60, // Top 60% of screen
    size: seededRandom(i * 3 + 3) * 8 + 4, // 4-12px
    delay: seededRandom(i * 3 + 4) * 2,
    duration: seededRandom(i * 3 + 5) * 2 + 1.5, // 1.5-3.5s
  }));
}

export function StarDecoration({ count = 15, className }: StarDecorationProps) {
  const [stars, setStars] = useState<Star[]>(() => generateStars(count));

  useEffect(() => {
    setStars(generateStars(count));
  }, [count]);

  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 z-[5] overflow-hidden",
        className
      )}
      aria-hidden="true"
    >
      {stars.map((star) => (
        <motion.div
          key={star.id}
          className="absolute"
          style={{
            left: `${star.x}%`,
            top: `${star.y}%`,
            width: star.size,
            height: star.size,
          }}
          initial={{ opacity: 0.3, scale: 0.8 }}
          animate={{
            opacity: [0.3, 1, 0.3],
            scale: [0.8, 1, 0.8],
          }}
          transition={{
            duration: star.duration,
            repeat: Infinity,
            delay: star.delay,
            ease: "easeInOut",
          }}
        >
          <StarIcon className="h-full w-full text-gold" />
        </motion.div>
      ))}
    </div>
  );
}

function StarIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
    >
      <path d="M12 2L14.4 8.2L21 9.2L16 14.2L17.2 21L12 18L6.8 21L8 14.2L3 9.2L9.6 8.2L12 2Z" />
    </svg>
  );
}
