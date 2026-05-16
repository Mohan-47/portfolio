// Removed framer-motion import entirely for this specific component
import { GitFork, ExternalLink } from "lucide-react";

export default function MainQuestCard({ quest }) {
  return (
    <div
      // Removed motion physics, kept standard Tailwind hover styling
      className="bg-surface/50 border border-border p-6 md:p-8 relative group transition-all duration-300 hover:border-border-strong hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)] "
    >
      <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-300 ease-out"></div>

      <div className="flex flex-col gap-8 relative z-10">
        <div className="flex items-start justify-between">
          <div className="space-y-4 max-w-3xl">
            <h4 className="font-heading text-2xl font-bold text-text-primary">
              {quest.title}
            </h4>
            <p className="font-body text-text-secondary leading-relaxed">
              {quest.description}
            </p>
          </div>
          <div className="flex items-end gap-3 shrink-0">
            {/* Status Badge */}
            <span className="font-mono text-xs text-text-muted border border-border bg-primary-deep/20 px-2 py-1 uppercase tracking-widest whitespace-nowrap group-hover:border-primary/50 group-hover:text-primary transition-all">
              {quest.status}
            </span>

            {/* Action Anchors */}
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
                    className="text-text-primary/60 hover:text-primary hover:rotate-12 transition-all duration-300 ease-out group-hover:text-text-primary"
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
                    className="text-text-primary/60 hover:text-primary hover:rotate-12 transition-all duration-300 ease-out group-hover:text-text-primary"
                  />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6 border-t border-border-strong">
          <div>
            <span className="block font-mono text-xs text-primary mb-4 tracking-widest uppercase">
              System_Metrics
            </span>
            <div className="flex flex-col gap-3">
              {quest.metrics.map((m) => (
                <div
                  key={m.label}
                  className="flex justify-between items-center border-b border-border/40 pb-2"
                >
                  <span className="font-mono text-xs text-text-muted">
                    {m.label}
                  </span>
                  <span className="font-mono text-xs text-text-primary">
                    {m.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <span className="block font-mono text-xs text-primary mb-4 tracking-widest uppercase">
              Tech_Stack
            </span>
            <div className="flex flex-wrap gap-2">
              {quest.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-xs text-text-primary/70 bg-surface-elevated/30 px-3 py-1.5 border border-border group-hover:border-text-primary/50 group-hover:text-text-primary transition-all duration-200"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
