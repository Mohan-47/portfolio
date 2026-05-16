import MainQuestCard from "../components/MainQuestCard";
import SideQuestCard from "../components/SideQuestCard";
import { Fingerprint, Cpu } from "lucide-react";
import { motion } from "motion/react";

export default function Quests() {
  const mainQuest = {
    id: "01_MAIN",
    title: "Tradify - Real-Time Market Data Pipeline",
    description:
      "Engineered a high-throughput event-driven pipeline to process live market tick data with low-latency guarantees. Designed a Kafka-based architecture to separate real-time streaming from high-throughput storage workflows.",
    stack: ["Kafka", "Spring Boot", "TimescaleDB", "Docker"],
    metrics: [
      { label: "BATCH_CAPACITY", value: "500 RECORDS/WRITE" },
      { label: "DATA_LOSS", value: "0%" },
      { label: "LATENCY", value: "OPTIMIZED" },
    ],
    status: "[ IN_PROGRESS ]",
    github: "https://github.com/Mohan-47/tradify",
    live: "tradify.vercel.app",
  };

  const sideQuests = [
    {
      id: "02_SIDE_A",
      title: "Biometric EVM",
      description:
        "Built a biometric voting system with fingerprint-based authentication, ensuring secure voter validation and reliable vote capture under constrained hardware conditions.",
      stack: ["Python", "Raspberry Pi"],
      status: "[ CLEARED ] +500 XP",
      icon: (
        <Fingerprint className="w-5 h-5 text-secondary opacity-70 group-hover:opacity-100 transition-opacity" />
      ),
      github:
        "https://github.com/Mohan-47/Biometric-based-Electronic-Voting-Machine",
      live: "",
    },
    {
      id: "02_SIDE_B",
      title: "5-DOF Robotic Arm",
      description:
        "Engineered a 5-DOF robotic arm controlled via a custom Android app, implementing real-time communication and precise motion control through Bluetooth integration.",
      stack: ["Arduino", "Kotlin", "Bluetooth"],
      status: "[ CLEARED ] +500 XP",
      icon: (
        <Cpu className="w-5 h-5 text-secondary opacity-70 group-hover:opacity-100 transition-opacity" />
      ),
      github:
        "https://github.com/Mohan-47/Android-Controlled-Robotic-Arm-with-real-time-Bluetooth-Interface",
      live: "",
    },
  ];

  return (
    <section id="quests" className="w-full min-h-screen px-6 md:px-24 py-24">
      <div className="mb-12 border-b border-border pb-4">
        <h2 className="font-heading text-3xl font-bold text-text-primary uppercase tracking-wider">
          <span className="text-primary mr-2">01 //</span> Quests
        </h2>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6, ease: "easeOut" }}
        className="mb-16"
      >
        <h3 className="font-mono text-sm text-text-muted mb-4 uppercase tracking-widest">
          Main_Quests
        </h3>
        <MainQuestCard quest={mainQuest} />
      </motion.div>

      <div>
        <h3 className="font-mono text-sm text-text-muted mb-4 uppercase tracking-widest">
          Side_Quests
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {sideQuests.map((quest, index) => (
            <motion.div
              key={quest.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.15 }}
            >
              <SideQuestCard quest={quest} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
