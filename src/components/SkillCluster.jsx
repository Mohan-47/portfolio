// SkillCluster.jsx
import { motion } from "motion/react";

export default function SkillCluster({
  title,
  skills,
  activeNode,
  setActiveNode,
}) {
  return (
    <div className="border border-border-strong bg-surface/50 p-4 md:p-6 hover:border-primary/50 transition-all duration-200 w-full">
      <span className="font-mono text-xs text-text-muted uppercase tracking-widest block mb-4 md:mb-6 text-left">
        [{title}]
      </span>
      {/* FIXED: Balanced gaps for fluid wrapping configurations on compact displays */}
      <div className="flex flex-wrap gap-2.5 md:gap-4 justify-start w-full">
        {skills.map((skill) => {
          const isActive = activeNode.id === skill.id;

          // Defensively evaluate accent colors based on object metrics
          const isSecondary = skill.color?.includes("secondary");

          return (
            <motion.button
              key={skill.id}
              onClick={() => setActiveNode(skill)}
              whileHover={{
                y: -2,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 25 },
              }}
              whileTap={{ scale: 0.98, y: 1 }}
              animate={
                isActive
                  ? {
                      y: -4,
                      borderColor: isSecondary
                        ? "var(--color-secondary)"
                        : "var(--color-primary)",
                      boxShadow: isSecondary
                        ? "0 0 20px rgba(255, 185, 95, 0.15)"
                        : "0 0 20px rgba(221, 183, 255, 0.15)",
                    }
                  : {
                      y: 0,
                      borderColor: "var(--color-border, #353534)",
                      boxShadow: "none",
                    }
              }
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              /* FIXED: Micro-adjusted paddings so long titles wrap nicely on mobile viewports */
              className={`flex items-center gap-2 md:gap-3 px-3 py-2.5 md:px-4 md:py-3 border font-mono text-xs md:text-sm uppercase tracking-wider cursor-pointer select-none rounded-none ${
                isActive
                  ? "bg-surface-elevated/30 text-text-primary"
                  : "bg-surface text-text-secondary"
              }`}
            >
              {/* Icon Node */}
              <span
                className={`transition-colors duration-200 shrink-0 flex items-center justify-center [&>svg]:w-4 [&>svg]:h-4 md:[&>svg]:w-5 md:[&>svg]:h-5 ${
                  isActive
                    ? isSecondary
                      ? "text-secondary"
                      : "text-primary"
                    : "text-text-muted"
                }`}
              >
                {skill.icon}
              </span>

              {/* Label Text */}
              <span className="font-heading text-xs md:text-sm font-bold tracking-wider uppercase whitespace-nowrap">
                {skill.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
