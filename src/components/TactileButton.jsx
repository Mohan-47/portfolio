// import React from "react";
import { motion } from "motion/react";

export default function TactileButton({
  children,
  className = "",
  disabled = false,
  variant = "primary", // "primary" | "secondary" | "outline"
  ...props
}) {
  // Define base style configurations matching your system theme
  const variants = {
    primary:
      "bg-primary text-black font-bold border-primary hover:bg-surface/50 hover:text-primary hover:border-primary-strong shadow-[0_0_15px_rgba(221,183,255,0.15)]",
    secondary:
      "bg-color-secondary text-black border-color-secondary hover:bg-color-secondary/10 hover:text-color-secondary",
    outline:
      "border-border text-text-muted hover:border-text-primary hover:text-text-primary bg-background/50 backdrop-blur-sm",

    primaryInverted:
      "bg-surface/50 text-primary font-bold border border-primary hover:bg-primary hover:text-background hover:border-primary-strong shadow-[0_0_15px_rgba(221,183,255,0.15)]",
  };

  return (
    <motion.button
      // 1. Hover Physics: Slight expansion + snappy spring lifting it off the grid
      whileHover={
        !disabled
          ? {
              scale: 1.02,
              y: -2,
            }
          : {}
      }
      // 2. Tactile Click Physics: This replicates depressing a solid mechanical switch.
      // It scales down sharply, drops its elevation (y), and completely kills the shadow
      whileTap={
        !disabled
          ? {
              scale: 0.98,
              y: 1,
              boxShadow: "0 0 0px rgba(0,0,0,0)",
            }
          : {}
      }
      // 3. Mechanical Snap Transition: High stiffness, crisp mechanical damping
      transition={{
        type: "spring",
        stiffness: 400,
        damping: 25,
      }}
      disabled={disabled}
      className={`px-8 py-4 border font-mono text-sm uppercase cursor-pointer select-none transition-colors duration-200 ${disabled ? "bg-surface text-color-text-muted border-color-border cursor-not-allowed opacity-50 shadow-none" : variants[variant]} 
        ${className}`}
      {...props}
    >
      {children}
    </motion.button>
  );
}
