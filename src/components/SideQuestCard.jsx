import { motion } from "motion/react";
import { GitFork, ExternalLink } from "lucide-react";

export default function SideQuestCard({ quest }) {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="bg-surface/50 border border-border p-6 relative group transition-colors duration-300 hover:border-border-strong flex flex-col justify-between h-full"
    >
      <div className="absolute top-0 left-0 w-1 h-0 bg-secondary group-hover:h-full transition-all duration-300 ease-out"></div>

      <div>
        <div className="flex justify-between items-start mb-4">
          <h4 className="font-heading text-xl font-bold text-text-primary">
            {quest.title}
          </h4>
          <div className="p-2 bg-background border border-border rounded-sm">
            {quest.icon}
          </div>
        </div>

        <p className="font-body text-sm text-text-secondary mb-8">
          {quest.description}
        </p>
      </div>

      <div className="flex justify-between items-end border-t border-border-strong pt-4 mt-auto">
        <div className="flex gap-2 flex-wrap">
          {/* FIXED: Changed quest.loot to quest.stack */}
          {quest.stack.map((tech) => (
            <span
              key={tech}
              className="font-mono text-xs text-text-primary/70 bg-surface-elevated/30 px-3 py-1.5 border border-border group-hover:border-text-primary/50 group-hover:text-text-primary transition-all duration-200"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="flex items-end gap-3 shrink-0">
          <span className="font-mono text-xs text-text-primary/70 border border-border bg-surface-elevated/20 px-2 py-1 uppercase tracking-widest whitespace-nowrap group-hover:border-text-primary/50 group-hover:text-text-primary transition-all">
            {quest.status}
          </span>
          <div className="flex items-center gap-3 text-text-muted font-mono text-xs pt-1">
            {/* GitHub Link */}
            {quest.github && (
              <a
                href={quest.github}
                target="_blank"
                rel="noopener noreferrer"
                title="GitHub Repository"
                className="p-1 hover:text-primary transition-colors cursor-pointer flex items-center gap-1 group/link"
              >
                <GitFork
                  size={20}
                  className="text-text-primary/60 hover:text-secondary hover:rotate-12 transition-all duration-300 ease-out group-hover:text-text-primary"
                />
              </a>
            )}

            {/* Live Link */}
            {quest.live && (
              <a
                href={quest.live}
                target="_blank"
                rel="noopener noreferrer"
                title="Live Deployment"
                className="p-1 hover:text-secondary transition-colors cursor-pointer flex items-center gap-1 group/link"
              >
                <ExternalLink
                  size={20}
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
