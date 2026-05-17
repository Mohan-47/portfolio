// Log.jsx
import { Briefcase, GraduationCap, GitCommit } from "lucide-react";
import { motion } from "motion/react";

export default function Log() {
  const auditTrail = [
    {
      id: "RUNTIME_01",
      type: "work",
      role: "Systems Engineer",
      node: "Infosys",
      timestamp: "JUL '25 - PRESENT",
      status: "[ IN_PROGRESS ]",
      icon: <Briefcase className="w-4 h-4 md:w-5 md:h-5 text-primary" />,
      logs: [
        "Resolved production-critical issues using SQL and PL/SQL across multiple systems.",
        "Traced data flow across services and databases to debug complex failures.",
        "Maintained high system availability by deploying fixes in live environments with zero downtime.",
      ],
    },
    {
      id: "BOOT_SEQUENCE",
      type: "education",
      role: "B.Tech in Electronics & Communication",
      node: "Vignan's Institute of Info. Tech",
      timestamp: "DEC '21 - APR '25",
      status: "[ CLEARED ] +2000 EXP",
      icon: <GraduationCap className="w-4 h-4 md:w-5 md:h-5 text-text-muted" />,
      logs: [
        "Completed B.Tech in Electronics & Communication with 9.1 GPA.",
        "Built strong fundamentals in systems, hardware-software interaction, and problem-solving.",
      ],
    },
  ];

  return (
    <section id="log" className="w-full min-h-screen px-4 md:px-24 py-24">
      {/* Header Animation */}
      <div className="mb-16 border-b border-border pb-4">
        <h2 className="font-heading text-2xl md:text-3xl font-bold text-text-primary uppercase tracking-wider text-left">
          <span className="text-primary mr-2">03 //</span> Mission_Log
        </h2>
      </div>

      <div className="relative max-w-6xl mx-auto">
        {/* Glowing Vertical Line */}
        {/* Adjusted left placement to guarantee alignment with icon positions on mobile */}
        <div className="absolute left-[17px] md:left-[50%] top-0 bottom-0 w-px bg-border-strong">
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: "100%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.5, ease: "easeOut" }}
            className="absolute top-0 left-0 w-full bg-gradient-to-b from-primary via-primary/20 to-transparent"
          />
        </div>

        <div className="space-y-12 md:space-y-16">
          {auditTrail.map((entry, index) => {
            const isLeft = index % 2 === 0;
            return (
              <motion.div
                key={entry.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.5, delay: index * 0.2 }}
                /* FIXED: Forces consistent center balancing across mobile views */
                className="relative flex flex-row justify-between items-center w-full"
              >
                {/* Node Icon Container */}
                {/* FIXED: Scaled size down slightly for mobile layout constraints */}
                <div className="absolute left-0 md:left-1/2 -translate-x-0 md:-translate-x-1/2 z-10 bg-[#030303] p-1.5 md:p-2 border border-border-strong rounded-sm flex items-center justify-center">
                  {entry.icon}
                </div>

                {/* FLEXBOX SPACER */}
                {!isLeft && <div className="hidden md:block w-[45%]"></div>}

                {/* The Card Container */}
                {/* FIXED: Shifted padding layout rules down cleanly for mobile viewports */}
                <div
                  className={`w-full md:w-[45%] pl-10 md:pl-0 ${isLeft ? "md:text-left md:pr-16" : "md:text-left md:pl-16"}`}
                >
                  <div
                    className={`p-5 md:p-8 border transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_0_25px_rgba(221,183,255,0.08)] ${entry.type === "work" ? "bg-surface/50 border-border hover:border-primary/50 shadow-[0_0_20px_rgba(0,0,0,0.5)]" : "bg-surface-elevated/20 border-border border-dashed hover:border-border-strong"}`}
                  >
                    <div
                      className={`flex items-center gap-2 mb-3 ${isLeft ? "md:justify-end" : "justify-start"}`}
                    >
                      <GitCommit
                        className={`w-4 h-4 shrink-0 ${entry.type === "work" ? "text-primary" : "text-text-muted"}`}
                      />
                      <span className="font-mono text-[10px] md:text-xs text-text-muted tracking-widest whitespace-nowrap">
                        {entry.timestamp}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl md:text-2xl font-bold text-text-primary mb-1 text-left">
                      {entry.role}
                    </h3>
                    <h4
                      className={`font-mono text-sm mb-4 md:mb-6 text-left ${entry.type === "work" ? "text-primary" : "text-text-secondary"}`}
                    >
                      @ {entry.node}
                    </h4>

                    <ul className="space-y-3 font-body text-xs md:text-sm text-text-secondary">
                      {entry.logs.map((log, i) => (
                        <li key={i} className="flex gap-2.5 items-start">
                          <span className="text-primary/50 block mt-0.5 shrink-0">
                            {">"}
                          </span>
                          <span className="text-left text-pretty">{log}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="w-full text-left">
                      <div
                        className={`mt-6 md:mt-8 inline-block font-mono text-[9px] md:text-[10px] uppercase tracking-widest px-3 py-1.5 border ${entry.type === "work" ? "text-primary border-primary/50 bg-primary/5" : "text-text-muted border-border"}`}
                      >
                        STATUS: {entry.status}
                      </div>
                    </div>
                  </div>
                </div>

                {/* FLEXBOX SPACER */}
                {isLeft && <div className="hidden md:block w-[45%]"></div>}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
