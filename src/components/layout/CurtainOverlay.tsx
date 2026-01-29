"use client";

import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface CurtainOverlayProps {
  isOpen: boolean;
  onOpen?: () => void;
  onAnimationComplete?: () => void;
  className?: string;
}

export function CurtainOverlay({
  isOpen,
  onOpen,
  onAnimationComplete,
  className,
}: CurtainOverlayProps) {
  const handleClick = () => {
    if (!isOpen && onOpen) {
      onOpen();
    }
  };

  return (
    <div
      className={cn(
        "fixed inset-0 z-[100] overflow-hidden",
        !isOpen ? "cursor-pointer" : "pointer-events-none",
        className
      )}
      onClick={handleClick}
    >
      <AnimatePresence onExitComplete={onAnimationComplete}>
        {!isOpen && (
          <>
            {/* Left Curtain */}
            <motion.div
              key="left-curtain"
              className="absolute left-0 top-0 h-full w-1/2 origin-left"
              initial={{ x: 0 }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{
                duration: 1.2,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              {/* Main fabric */}
              <div className="absolute inset-0 bg-gradient-to-r from-curtain-dark via-curtain to-curtain" />

              {/* Folds pattern */}
              <div className="absolute inset-0">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-black/20 to-transparent"
                    style={{ left: `${(i + 1) * 11}%` }}
                  />
                ))}
              </div>

              {/* Inner shadow for depth */}
              <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-black/30 to-transparent" />

              {/* Gold trim on inner edge */}
              <div className="absolute right-0 top-0 h-full w-2 bg-gradient-to-b from-gold via-gold-dark to-gold" />

              {/* Decorative tassel */}
              <motion.div
                className="absolute right-4 top-1/3"
                animate={{ rotate: [0, 2, -2, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              >
                <div className="h-16 w-3 rounded-full bg-gold shadow-lg" />
                <div className="mx-auto mt-1 h-8 w-4 rounded-b-full bg-gradient-to-b from-gold to-gold-dark" />
              </motion.div>
            </motion.div>

            {/* Right Curtain */}
            <motion.div
              key="right-curtain"
              className="absolute right-0 top-0 h-full w-1/2 origin-right"
              initial={{ x: 0 }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{
                duration: 1.2,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              {/* Main fabric */}
              <div className="absolute inset-0 bg-gradient-to-l from-curtain-dark via-curtain to-curtain" />

              {/* Folds pattern */}
              <div className="absolute inset-0">
                {[...Array(8)].map((_, i) => (
                  <div
                    key={i}
                    className="absolute top-0 h-full w-px bg-gradient-to-b from-transparent via-black/20 to-transparent"
                    style={{ right: `${(i + 1) * 11}%` }}
                  />
                ))}
              </div>

              {/* Inner shadow for depth */}
              <div className="absolute inset-y-0 left-0 w-8 bg-gradient-to-r from-black/30 to-transparent" />

              {/* Gold trim on inner edge */}
              <div className="absolute left-0 top-0 h-full w-2 bg-gradient-to-b from-gold via-gold-dark to-gold" />

              {/* Decorative tassel */}
              <motion.div
                className="absolute left-4 top-1/3"
                animate={{ rotate: [0, -2, 2, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
              >
                <div className="h-16 w-3 rounded-full bg-gold shadow-lg" />
                <div className="mx-auto mt-1 h-8 w-4 rounded-b-full bg-gradient-to-b from-gold to-gold-dark" />
              </motion.div>
            </motion.div>

            {/* Center seam glow when closed */}
            <motion.div
              className="absolute left-1/2 top-0 h-full w-1 -translate-x-1/2 bg-gradient-to-b from-gold/50 via-gold/80 to-gold/50"
              initial={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            />

            {/* Tap to open prompt */}
            <motion.div
              className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <motion.div
                className="rounded-full bg-gold/90 px-8 py-4 shadow-lg"
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <p className="font-playful text-2xl font-bold text-text-primary sm:text-3xl">
                  ✨ Tap to Open! ✨
                </p>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
