// SkillTerminal.jsx
import { motion } from "motion/react";
import { BorderBeam } from "./BorderBeam";

export default function SkillTerminal({ activeNode }) {
  return (
    <div className="relative w-full bg-[#050505] border border-border-strong rounded-sm overflow-hidden shadow-2xl">
      {/* THE BORDER BEAM */}
      <BorderBeam duration={8} size={250} />

      {/* Terminal Header */}
      <div className="bg-surface/50 flex items-center px-4 py-3 border-b border-border-strong select-none">
        <div className="flex gap-2 shrink-0">
          <div className="w-3 h-3 rounded-full bg-error/80"></div>
          <div className="w-3 h-3 rounded-full bg-secondary/80"></div>
          <div className="w-3 h-3 rounded-full bg-success/80"></div>
        </div>
        <span className="mx-auto font-mono text-xs text-text-muted uppercase tracking-widest pr-6">
          Node_Inspector
        </span>
      </div>

      {/* Terminal Body */}
      {/* ADJUSTED: Mobile padding scale parameters keep terminal content insulated */}
      <div className="p-5 md:p-8 w-full">
        <div className="mb-6 md:mb-8 border-b border-border-strong pb-5 md:pb-6 w-full">
          <span className="block text-left font-mono text-xs text-text-muted uppercase tracking-widest">
            ACTIVE_NODE:
          </span>
          {/* FIXED: Added defensive break-words and explicit left alignment for long string values */}
          <h3
            className={`font-heading text-2xl sm:text-3xl md:text-4xl font-bold mt-2 text-left break-words ${activeNode.color.split(" ")[1]}`}
          >
            {activeNode.name}
          </h3>
        </div>

        <div className="space-y-5 md:space-y-6 w-full">
          <div className="text-left">
            <span className="block font-mono text-xs text-text-muted mb-2 tracking-widest">
              CLASS_TYPE
            </span>
            <span className="inline-block font-mono text-sm bg-surface-elevated/40 border border-border px-3 py-1 text-text-primary">
              {activeNode.class}
            </span>
          </div>

          <div>
            <span className="block text-left font-mono text-xs text-text-muted mb-2 tracking-widest">
              SYSTEM_CALIBRATION
            </span>
            <div className="w-full h-2 bg-surface-elevated overflow-hidden rounded-none">
              <motion.div
                className={`h-full ${
                  activeNode.color.includes("secondary")
                    ? "bg-secondary"
                    : activeNode.color.includes("text-primary")
                      ? "bg-text-primary"
                      : "bg-primary"
                }`}
                initial={{ width: 0 }}
                animate={{ width: `${activeNode.level}%` }}
                transition={{ type: "spring", stiffness: 100, damping: 20 }}
              />
            </div>
            <div className="text-right mt-1 font-mono text-xs text-secondary/60">
              {activeNode.level} / 100
            </div>
          </div>

          <div className="text-left">
            <span className="block font-mono text-xs text-text-muted mb-2 tracking-widest">
              EXECUTION_LOG
            </span>
            {/* FIXED: Added text-pretty and clear left alignment for text descriptions */}
            <p className="font-body text-sm leading-relaxed text-text-secondary text-pretty">
              {activeNode.description}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
