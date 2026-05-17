// MainQuestCard.jsx
import { GitFork, ExternalLink } from "lucide-react";

export default function MainQuestCard({ quest }) {
  return (
    <div className="bg-surface/50 border border-border p-5 mobile-card-fix md:p-8 relative group transition-all duration-300 hover:border-border-strong hover:shadow-[0_10px_30px_rgba(0,0,0,0.8)]">
      <div className="absolute top-0 left-0 w-1 h-0 bg-primary group-hover:h-full transition-all duration-300 ease-out"></div>

      <div className="flex flex-col gap-6 md:gap-8 relative z-10">
        {/* RESPONSIVE HEADER CONTAINER: Vertical stack on mobile, Row layout on Desktop */}
        <div className="flex flex-col md:flex-row items-start justify-between gap-4 w-full">
          <div className="space-y-2 md:space-y-4 w-full">
            <h4 className="font-heading text-xl md:text-2xl font-bold text-text-primary text-left break-words">
              {quest.title}
            </h4>
            <p className="font-body text-sm md:text-base text-text-secondary leading-relaxed text-left text-pretty">
              {quest.description}
            </p>
          </div>

          {/* ACTION BUTTON PACK: Keeps buttons safely aligned without clipping bounds */}
          <div className="flex items-center gap-3 shrink-0 self-start md:self-auto pt-1">
            {/* Status Badge */}
            <span className="font-mono text-[10px] md:text-xs text-text-muted border border-border bg-primary-deep/20 px-2 py-1 uppercase tracking-widest whitespace-nowrap group-hover:border-primary/50 group-hover:text-primary transition-all">
              {quest.status}
            </span>

            {/* Action Anchors */}
            <div className="flex items-center gap-3 text-text-muted font-mono text-xs">
              {quest.github && (
                <a
                  href={quest.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="GitHub Repository"
                  className="p-1 hover:text-primary transition-colors cursor-pointer flex items-center gap-1 group/link"
                >
                  <GitFork
                    size={18}
                    className="text-text-primary/60 hover:text-primary hover:rotate-12 transition-all duration-300 ease-out group-hover:text-text-primary"
                  />
                </a>
              )}

              {quest.live && (
                <a
                  href={quest.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  title="Live Deployment"
                  className="p-1 hover:text-secondary transition-colors cursor-pointer flex items-center gap-1 group/link"
                >
                  <ExternalLink
                    size={18}
                    className="text-text-primary/60 hover:text-primary hover:rotate-12 transition-all duration-300 ease-out group-hover:text-text-primary"
                  />
                </a>
              )}
            </div>
          </div>
        </div>

        {/* METRICS & TECH STACK GRID */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-border-strong">
          <div>
            <span className="block text-left font-mono text-xs text-primary mb-3 tracking-widest uppercase">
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
            <span className="block text-left font-mono text-xs text-primary mb-3 tracking-widest uppercase">
              Tech_Stack
            </span>
            <div className="flex flex-wrap gap-2 justify-start">
              {quest.stack.map((tech) => (
                <span
                  key={tech}
                  className="font-mono text-[11px] md:text-xs text-text-primary/70 bg-surface-elevated/30 px-2.5 py-1 border border-border group-hover:border-text-primary/50 group-hover:text-text-primary transition-all duration-200"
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
