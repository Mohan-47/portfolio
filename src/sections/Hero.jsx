// import React from "react";
import { motion } from "motion/react";
// Import your new clean component
import { AnimatedGridPattern } from "../components/AnimatedGrid";
import TextType from "../components/TextType";
import TactileButton from "../components/TactileButton";

export default function Hero() {
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.15, delayChildren: 0.2 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
  };

  return (
    <section
      id="hero"
      className="relative min-h-[90vh] w-full flex flex-col justify-center px-6 md:px-24 overflow-hidden"
    >
      {/* THE STANDALONE ANIMATED GRID */}
      <AnimatedGridPattern
        numSquares={30}
        maxOpacity={0.15}
        duration={3}
        repeatDelay={2}
        // Normal string instead of cn()
        className="[mask-image:radial-gradient(800px_circle_at_center,white,transparent)] absolute inset-0 z-0 h-full w-full skew-y-6 stroke-primary/10 text-text-muted/60"
      />

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="show"
        className="max-w-4xl relative z-10 mt-12"
      >
        <motion.div
          variants={itemVariants}
          className="flex items-center gap-4 font-mono text-xs text-text-muted mb-4 tracking-widest uppercase"
        >
          <span className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse block"></span>
            <span> Sys_status: Online</span>
          </span>
          <span className="hidden md:inline border-l border-border pl-4">
            Node: _MSG
          </span>
        </motion.div>

        <motion.div variants={itemVariants} className="space-y-2 mb-3">
          <h1 className="font-heading text-5xl md:text-7xl font-bold text-text-primary tracking-tight">
            MOHAN SAI GORU
          </h1>
          <h2 className="font-heading text-3xl md:text-5xl font-bold text-primary">
            // SOFTWARE ENGINEER
          </h2>
        </motion.div>

        <motion.p
          variants={itemVariants}
          className="font-body text-text-secondary max-w-4xl tracking-tight text-sm md:text-lg leading-relaxed mb-10 "
        >
          <TextType
            text={[
              "Building high-throughput backend systems.",
              "Designing low-latency event-driven pipelines.",
              "Debugging production systems across services and databases.",
            ]}
            typingSpeed={60}
            deletingSpeed={30}
            pauseDuration={3000}
            className="font-mono text-sm md:text-lg text-text-secondary tracking-tight"
          />
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap gap-4 font-mono text-sm"
        >
          {/* <a href="#console">
            <button className="px-8 py-4 font-bold border border-primary text-black bg-primary hover:bg-primary/10 transition-all duration-300 uppercase cursor-pointer hover:border-primary-strong hover:text-primary-strong shadow-[0_0_20px_rgba(221,183,255,0.1)] hover:shadow-[0_0_30px_rgba(221,183,255,0.2)]">
              Initiate_contact
            </button>
          </a>
          <button className="px-8 py-4 border border-border text-text-muted hover:border-text-primary hover:text-text-primary transition-all duration-300 uppercase cursor-pointer bg-background/50 backdrop-blur-sm">
            Download_resume
          </button> */}
          <a href="#console">
            <TactileButton variant="primaryInverted">
              Initiate_contact
            </TactileButton>
          </a>
          <a
            href="https://drive.google.com/file/d/19M1iyXgZQMFtkdBgM5LdUD7tt3p-i7_B/view?usp=sharing"
            target="_blank"
            rel="noopener noreferrer"
          >
            <TactileButton variant="outline">Download_resume</TactileButton>
          </a>
        </motion.div>
      </motion.div>
    </section>
  );
}
