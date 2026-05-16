import { motion } from "motion/react";

export default function SkillCluster({
  title,
  skills,
  activeNode,
  setActiveNode,
}) {
  return (
    <div className="border border-border-strong bg-surface/50 p-6 hover:border-primary/50 transition-all duration-200">
      <span className="font-mono text-xs text-text-muted uppercase tracking-widest block mb-6">
        [{title}]
      </span>
      <div className="flex flex-wrap gap-4">
        {skills.map((skill) => {
          const isActive = activeNode.id === skill.id;
          return (
            <motion.button
              key={skill.id}
              onClick={() => setActiveNode(skill)}
              // 1. Hover Physics
              whileHover={{
                y: -2,
                scale: 1.02,
                transition: { type: "spring", stiffness: 400, damping: 25 },
              }}
              // 2. Tactile Feedback
              whileTap={{ scale: 0.98, y: 1 }}
              // 3. Consolidated Animation Engine: Movement, borders, and colors all follow ONE spring curve
              animate={
                isActive
                  ? {
                      y: -4,
                      borderColor: skill.color.includes("secondary")
                        ? "var(--color-secondary)"
                        : "var(--color-primary)",
                      boxShadow: skill.color.includes("secondary")
                        ? "0 0 20px rgba(255, 185, 95, 0.15)" // Matching amber glow if secondary
                        : "0 0 20px rgba(221, 183, 255, 0.15)", // Purple glow if primary
                    }
                  : {
                      y: 0,
                      borderColor: "var(--color-border, #353534)",
                      boxShadow: "none",
                    }
              }
              // This snappy spring now governs layout, border color, AND glow all at once
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              // 4. Cleaned Classes: REMOVED `transition-colors duration-300` so it doesn't fight Motion
              className={`flex items-center gap-3 px-4 py-3 border  font-mono text-sm uppercase tracking-widest cursor-pointer ${
                isActive
                  ? "bg-surface-elevated/30 text-text-primary"
                  : "bg-surface text-text-secondary"
              }`}
            >
              {/* Icon Wrapper */}
              <span
                className={`transition-colors duration-200 ${
                  isActive
                    ? skill.color.includes("secondary")
                      ? "text-secondary"
                      : "text-primary"
                    : "text-text-muted"
                }`}
              >
                {skill.icon}
              </span>

              {/* Label */}
              <span className="font-heading text-sm font-bold tracking-wider uppercase">
                {skill.name}
              </span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
