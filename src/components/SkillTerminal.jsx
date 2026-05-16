import { motion } from "motion/react";
import { BorderBeam } from "./BorderBeam";

export default function SkillTerminal({ activeNode }) {
  return (
    <div className="relative w-full bg-[#050505] border border-border-strong rounded-sm overflow-hidden shadow-2xl">
      {/* <div className="relative w-full bg-[#050505] border border-border-strong rounded-sm p-6 shadow-2xl"> */}

      {/* THE BORDER BEAM */}
      <BorderBeam duration={8} size={250} />
      {/* Terminal Header */}
      <div className="bg-surface/50 flex items-center px-4 py-3 border-b border-border-strong">
        <div className="flex gap-2">
          <div className="w-3 h-3 rounded-full bg-error/80"></div>
          <div className="w-3 h-3 rounded-full bg-secondary/80"></div>
          <div className="w-3 h-3 rounded-full bg-success/80"></div>
        </div>
        <span className="mx-auto font-mono text-xs text-text-muted uppercase tracking-widest">
          Node_Inspector
        </span>
      </div>

      {/* Terminal Body */}
      <div className="p-6 md:p-8">
        <div className="mb-8 border-b border-border-strong pb-6">
          <span className="font-mono text-xs text-text-muted uppercase tracking-widest">
            ACTIVE_NODE:
          </span>
          <h3
            className={`font-heading text-3xl md:text-4xl font-bold mt-2 ${activeNode.color.split(" ")[1]}`}
          >
            {activeNode.name}
          </h3>
        </div>

        <div className="space-y-6">
          <div>
            <span className="block font-mono text-xs text-text-muted mb-2 tracking-widest">
              CLASS_TYPE
            </span>
            <span className="font-mono text-sm bg-surface-elevated/40 border border-border px-3 py-1 text-text-primary">
              {activeNode.class}
            </span>
          </div>

          <div>
            <span className="block font-mono text-xs text-text-muted mb-2 tracking-widest">
              SYSTEM_CALIBRATION
            </span>
            <div className="w-full h-2 bg-surface-elevated overflow-hidden">
              {/* Upgrade the progress bar to a motion.div */}
              <motion.div
                className={`h-full ${
                  activeNode.color.includes("secondary")
                    ? "bg-secondary"
                    : activeNode.color.includes("text-primary")
                      ? "bg-text-primary"
                      : "bg-primary"
                }`}
                // This tells Framer Motion to animate the width whenever activeNode.level changes
                initial={{ width: 0 }}
                animate={{ width: `${activeNode.level}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />
            </div>
            <div className="text-right mt-1 font-mono text-xs text-secondary/60">
              {activeNode.level} / 100
            </div>
          </div>

          <div>
            <span className="block font-mono text-xs text-text-muted mb-2 tracking-widest">
              EXECUTION_LOG
            </span>
            <p className="font-body text-sm leading-relaxed text-text-secondary">
              {activeNode.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
