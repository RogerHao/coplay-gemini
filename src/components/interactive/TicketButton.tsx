"use client";

import { forwardRef } from "react";
import { motion, type HTMLMotionProps } from "framer-motion";
import { cn } from "@/lib/utils";

interface TicketButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  size?: "default" | "large";
  glowing?: boolean;
}

export const TicketButton = forwardRef<HTMLButtonElement, TicketButtonProps>(
  (
    {
      children,
      className,
      variant = "primary",
      size = "default",
      glowing = true,
      disabled,
      ...props
    },
    ref
  ) => {
    return (
      <motion.button
        ref={ref}
        className={cn(
          // Base styles
          "relative inline-flex items-center justify-center font-display font-bold",
          "transition-all duration-200 ease-out",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-gold/50",
          "disabled:pointer-events-none disabled:opacity-50",

          // Ticket shape with notched ends
          "rounded-button",

          // Touch-friendly sizing
          "min-h-[44px] min-w-[120px] touch-manipulation",

          // Size variants
          size === "default" && "px-6 py-3 text-lg",
          size === "large" && "px-8 py-4 text-xl sm:text-2xl",

          // Color variants
          variant === "primary" && [
            "bg-gradient-to-b from-gold via-gold to-gold-dark",
            "text-text-primary",
            "shadow-[0_4px_12px_rgba(255,213,79,0.4)]",
            "hover:shadow-[0_6px_20px_rgba(255,213,79,0.5)]",
            "hover:scale-105",
            "active:scale-95",
          ],
          variant === "secondary" && [
            "bg-gradient-to-b from-pink via-pink to-secondary",
            "text-text-primary",
            "shadow-soft",
            "hover:shadow-md",
            "hover:scale-105",
            "active:scale-95",
          ],

          className
        )}
        whileHover={{ scale: disabled ? 1 : 1.05 }}
        whileTap={{ scale: disabled ? 1 : 0.95 }}
        disabled={disabled}
        {...props}
      >
        {/* Ticket notch decorations */}
        <span
          className={cn(
            "absolute left-0 top-1/2 h-3 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full",
            variant === "primary" ? "bg-cream" : "bg-cream"
          )}
        />
        <span
          className={cn(
            "absolute right-0 top-1/2 h-3 w-1.5 -translate-y-1/2 translate-x-1/2 rounded-full",
            variant === "primary" ? "bg-cream" : "bg-cream"
          )}
        />

        {/* Glowing border effect */}
        {glowing && variant === "primary" && (
          <span className="absolute inset-0 animate-pulse-glow rounded-button" />
        )}

        {/* Button content */}
        <span className="relative z-10">{children}</span>
      </motion.button>
    );
  }
);

TicketButton.displayName = "TicketButton";
