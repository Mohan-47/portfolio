// SideQuestCard.jsx
import { motion } from "motion/react";
import { GitFork, ExternalLink } from "lucide-react";

export default function SideQuestCard({ quest }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="bg-surface/50 border border-border p-5 md:p-6 relative group transition-colors duration-300 hover:border-border-strong flex flex-col justify-between h-full w-full"
    >
      <div className="absolute top-0 left-0 w-1 h-0 bg-secondary group-hover:h-full transition-all duration-300 ease-out"></div>

      <div className="w-full">
        <div className="flex justify-between items-start gap-3 mb-4 w-full">
          <h4 className="font-heading text-lg md:text-xl font-bold text-text-primary text-left break-words">
            {quest.title}
          </h4>
          <div className="p-1.5 bg-background border border-border rounded-sm shrink-0">
            {quest.icon}
          </div>
        </div>

        <p className="font-body text-xs md:text-sm text-text-secondary mb-6 md:mb-8 text-left text-pretty">
          {quest.description}
        </p>
      </div>

      {/* FOOTER BLOCK - Clean wrapping controls for tech layouts */}
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4 border-t border-border-strong pt-4 mt-auto w-full">
        <div className="flex gap-1.5 flex-wrap justify-start">
          {quest.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-[10px] md:text-xs text-text-primary/70 bg-surface-elevated/30 px-2.5 py-1 border border-border group-hover:border-text-primary/50 group-hover:text-text-primary transition-all duration-200"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-3 shrink-0 w-full sm:w-auto pt-1">
          <span className="font-mono text-[10px] text-text-primary/70 border border-border bg-surface-elevated/20 px-2 py-1 uppercase tracking-widest whitespace-nowrap group-hover:border-text-primary/50 group-hover:text-text-primary transition-all">
            {quest.status}
          </span>
          <div className="flex items-center gap-2 text-text-muted font-mono text-xs">
            {quest.github && (
              <a
                href={quest.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Repository"
                className="p-1 hover:text-primary transition-colors cursor-pointer flex items-center justify-center group/link"
              >
                <GitFork
                  size={18}
                  className="text-text-primary/60 hover:text-secondary hover:rotate-12 transition-all duration-300 ease-out group-hover:text-text-primary"
                />
              </a>
            )}

            {quest.live && (
              <a
                href={quest.live}
                target="_blank"
                rel="noopener noreferrer"
                title="Live Deployment"
                className="p-1 hover:text-secondary transition-colors cursor-pointer flex items-center justify-center group/link"
              >
                <ExternalLink
                  size={18}
                  className="text-text-primary/60 hover:text-secondary hover:rotate-12 transition-all duration-300 ease-out group-hover:text-text-primary"
                />
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
