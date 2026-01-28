"use client";

import { motion } from "framer-motion";
import { StageLayout } from "@/components/layout";
import { StarDecoration } from "@/components/decorations";
import { TicketButton } from "@/components/interactive";
import { OwlMascot } from "@/components/mascot";

export default function Home() {
  return (
    <StageLayout>
      {/* Twinkling stars background */}
      <StarDecoration count={20} />

      {/* Main content container */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-8 px-4 py-16 text-center">
        {/* Title with playful font */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <h1 className="font-playful text-4xl font-bold text-text-primary sm:text-5xl md:text-6xl">
            Welcome to
          </h1>
          <h2 className="mt-2 font-playful text-5xl font-bold text-curtain sm:text-6xl md:text-7xl">
            CoPlay!
          </h2>
        </motion.div>

        {/* Subtitle */}
        <motion.p
          className="max-w-md font-display text-lg text-text-secondary sm:text-xl"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          Your magical story companion awaits!
        </motion.p>

        {/* Owl mascot */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <OwlMascot size="large" mood="excited" />
        </motion.div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <TicketButton size="large" glowing>
            Start the Story!
          </TicketButton>
        </motion.div>

        {/* Secondary action */}
        <motion.p
          className="mt-4 font-display text-sm text-text-muted"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.7 }}
        >
          Tap to begin your adventure
        </motion.p>
      </div>

      {/* Fixed owl mascot in corner (for larger screens) */}
      <div className="pointer-events-none fixed bottom-24 left-4 z-30 hidden md:block">
        <OwlMascot size="small" mood="happy" />
      </div>
    </StageLayout>
  );
}
