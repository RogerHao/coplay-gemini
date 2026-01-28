"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

interface OwlMascotProps {
  className?: string;
  size?: "small" | "medium" | "large";
  mood?: "happy" | "curious" | "excited";
}

export function OwlMascot({
  className,
  size = "medium",
  mood = "happy",
}: OwlMascotProps) {
  const sizeClasses = {
    small: "w-16 h-16",
    medium: "w-24 h-24 sm:w-28 sm:h-28",
    large: "w-32 h-32 sm:w-40 sm:h-40",
  };

  return (
    <motion.div
      className={cn("relative", sizeClasses[size], className)}
      initial={{ y: 0 }}
      animate={{ y: [0, -8, 0] }}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <svg
        viewBox="0 0 100 100"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-full w-full drop-shadow-lg"
      >
        {/* Body */}
        <ellipse cx="50" cy="60" rx="35" ry="35" fill="#8D6E63" />
        <ellipse cx="50" cy="60" rx="30" ry="30" fill="#A1887F" />

        {/* Belly */}
        <ellipse cx="50" cy="68" rx="20" ry="22" fill="#EFEBE9" />

        {/* Ear tufts */}
        <path
          d="M25 30 L30 15 L40 35 Z"
          fill="#8D6E63"
        />
        <path
          d="M75 30 L70 15 L60 35 Z"
          fill="#8D6E63"
        />

        {/* Face circle */}
        <ellipse cx="50" cy="45" rx="25" ry="23" fill="#EFEBE9" />

        {/* Eyes */}
        <motion.g
          animate={mood === "curious" ? { y: [-2, 2, -2] } : {}}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          {/* Left eye */}
          <circle cx="38" cy="42" r="10" fill="#FFF8E1" />
          <circle cx="38" cy="42" r="8" fill="#3E2723" />
          <motion.circle
            cx="40"
            cy="40"
            r="3"
            fill="white"
            animate={mood === "excited" ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity }}
          />

          {/* Right eye */}
          <circle cx="62" cy="42" r="10" fill="#FFF8E1" />
          <circle cx="62" cy="42" r="8" fill="#3E2723" />
          <motion.circle
            cx="64"
            cy="40"
            r="3"
            fill="white"
            animate={mood === "excited" ? { scale: [1, 1.2, 1] } : {}}
            transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
          />
        </motion.g>

        {/* Beak */}
        <path
          d="M50 50 L45 58 L50 62 L55 58 Z"
          fill="#FFD54F"
        />

        {/* Cheeks (blush) */}
        <ellipse cx="28" cy="50" rx="5" ry="3" fill="#FCE4EC" opacity="0.7" />
        <ellipse cx="72" cy="50" rx="5" ry="3" fill="#FCE4EC" opacity="0.7" />

        {/* Wings */}
        <motion.path
          d="M15 55 Q10 70 20 80 L25 65 Z"
          fill="#6D4C41"
          animate={mood === "excited" ? { rotate: [-5, 5, -5] } : {}}
          transition={{ duration: 0.3, repeat: Infinity }}
          style={{ transformOrigin: "20px 65px" }}
        />
        <motion.path
          d="M85 55 Q90 70 80 80 L75 65 Z"
          fill="#6D4C41"
          animate={mood === "excited" ? { rotate: [5, -5, 5] } : {}}
          transition={{ duration: 0.3, repeat: Infinity }}
          style={{ transformOrigin: "80px 65px" }}
        />

        {/* Feet */}
        <ellipse cx="40" cy="92" rx="8" ry="4" fill="#FFD54F" />
        <ellipse cx="60" cy="92" rx="8" ry="4" fill="#FFD54F" />

        {/* Optional: graduation cap for "wise" feel */}
        <rect x="35" y="12" width="30" height="5" fill="#3E2723" />
        <rect x="30" y="17" width="40" height="3" fill="#3E2723" />
        <circle cx="50" cy="10" r="3" fill="#FFD54F" />
      </svg>
    </motion.div>
  );
}
