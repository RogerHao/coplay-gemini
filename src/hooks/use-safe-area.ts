"use client";

import { useState, useEffect } from "react";

interface SafeAreaInsets {
  top: number;
  right: number;
  bottom: number;
  left: number;
}

export function useSafeArea(): SafeAreaInsets {
  const [insets, setInsets] = useState<SafeAreaInsets>({
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
  });

  useEffect(() => {
    const updateInsets = () => {
      const computedStyle = getComputedStyle(document.documentElement);
      setInsets({
        top: parseInt(computedStyle.getPropertyValue("--sat") || "0", 10),
        right: parseInt(computedStyle.getPropertyValue("--sar") || "0", 10),
        bottom: parseInt(computedStyle.getPropertyValue("--sab") || "0", 10),
        left: parseInt(computedStyle.getPropertyValue("--sal") || "0", 10),
      });
    };

    // Set CSS custom properties from env() values
    const style = document.documentElement.style;
    style.setProperty("--sat", "env(safe-area-inset-top)");
    style.setProperty("--sar", "env(safe-area-inset-right)");
    style.setProperty("--sab", "env(safe-area-inset-bottom)");
    style.setProperty("--sal", "env(safe-area-inset-left)");

    updateInsets();
    window.addEventListener("resize", updateInsets);
    window.addEventListener("orientationchange", updateInsets);

    return () => {
      window.removeEventListener("resize", updateInsets);
      window.removeEventListener("orientationchange", updateInsets);
    };
  }, []);

  return insets;
}
