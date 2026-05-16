// import React from "react";
import { motion } from "motion/react";

export const BorderBeam = ({
  className = "",
  size = 150, // Slightly larger beam looks better on dark backgrounds
  delay = 0,
  duration = 6,
  colorFrom = "var(--color-primary)", // Your Primary Purple (Solid)
  colorTo = "transparent", // Fading to transparent
  transition,
  style,
  reverse = false,
  initialOffset = 0,
  borderWidth = 1.5, // Crisp 1.5px border
}) => {
  return (
    <div
      className={`pointer-events-none absolute inset-0 rounded-[inherit] border-transparent ${className}`}
      style={{
        borderWidth: borderWidth,
        // Cross-browser CSS Masks to ensure the light ONLY stays on the border
        maskComposite: "exclude",
        WebkitMaskComposite: "xor",
        maskImage:
          "linear-gradient(white, white), linear-gradient(white, white)",
        WebkitMaskImage:
          "linear-gradient(white, white), linear-gradient(white, white)",
        maskClip: "padding-box, border-box",
        WebkitMaskClip: "padding-box, border-box",
      }}
    >
      <motion.div
        className="absolute aspect-square"
        style={{
          width: size,
          // The magic CSS property that traces the bounding box perfectly
          offsetPath: `rect(0 auto auto 0 round ${size}px)`,
          // Standard CSS gradient instead of Tailwind v4 classes
          background: `linear-gradient(to left, ${colorFrom}, ${colorTo}, transparent)`,
          ...style,
        }}
        initial={{ offsetDistance: `${initialOffset}%` }}
        animate={{
          offsetDistance: reverse
            ? [`${100 - initialOffset}%`, `${-initialOffset}%`]
            : [`${initialOffset}%`, `${100 + initialOffset}%`],
        }}
        transition={{
          repeat: Infinity,
          ease: "linear",
          duration,
          delay: -delay,
          ...transition,
        }}
      />
    </div>
  );
};
