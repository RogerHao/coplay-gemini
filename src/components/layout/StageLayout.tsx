"use client";

import { ReactNode } from "react";
import { CurtainFrame } from "./CurtainFrame";
import { StageFloor } from "./StageFloor";
import { HeaderValance } from "./HeaderValance";

interface StageLayoutProps {
  children: ReactNode;
  showCurtains?: boolean;
  showFloor?: boolean;
  showValance?: boolean;
}

export function StageLayout({
  children,
  showCurtains = true,
  showFloor = true,
  showValance = true,
}: StageLayoutProps) {
  return (
    <div className="relative min-h-dvh w-full overflow-hidden bg-cream">
      {/* Gold header valance */}
      {showValance && <HeaderValance />}

      {/* Main stage area with curtains */}
      <div className="relative flex min-h-dvh w-full">
        {/* Left curtain */}
        {showCurtains && <CurtainFrame side="left" />}

        {/* Center stage content */}
        <main className="relative z-[10] flex flex-1 flex-col items-center justify-center px-4 py-8 sm:px-8 md:px-12">
          {children}
        </main>

        {/* Right curtain */}
        {showCurtains && <CurtainFrame side="right" />}
      </div>

      {/* Wooden stage floor */}
      {showFloor && <StageFloor />}
    </div>
  );
}
