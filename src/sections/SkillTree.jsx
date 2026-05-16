import { useState } from "react";
import SkillCluster from "../components/SkillCluster";
import SkillTerminal from "../components/SkillTerminal";
import { Terminal, Database, Webhook, Cpu, Network } from "lucide-react";

export default function Skills() {
  // 1. The Raw Data Dictionary (Added resume skills)
  const skillDict = {
    java: {
      id: "java",
      name: "Java",
      level: 90,
      class: "CORE_RUNTIME",
      description: "Designing high-throughput backend systems.",
      icon: <Terminal className="w-5 h-5" />,
      color: "border-primary text-primary",
    },
    python: {
      id: "python",
      name: "Python",
      level: 85,
      class: "CORE_RUNTIME",
      description:
        "Used for rapid prototyping, automation, and hardware integration",
      icon: <Terminal className="w-5 h-5" />,
      color: "border-primary text-primary",
    },
    c: {
      id: "c",
      name: "C",
      level: 80,
      class: "LOW_LEVEL_NODE",
      description:
        "Low-level system interaction and embedded control with precise hardware communication.",
      icon: <Cpu className="w-5 h-5" />,
      color: "border-primary text-primary",
    },

    spring: {
      id: "spring",
      name: "Spring Boot",
      level: 90,
      class: "BACKEND_FRAMEWORK",
      description: "Building scalable REST APIs and enterprise microservices.",
      icon: <Webhook className="w-5 h-5" />,
      color: "border-primary text-primary",
    },
    rest: {
      id: "rest",
      name: "REST APIs",
      level: 85,
      class: "NETWORK_PROTOCOL",
      description:
        "Designing stateless, high-throughput endpoints for client-server communication.",
      icon: <Network className="w-5 h-5" />,
      color: "border-primary text-primary",
    },

    kafka: {
      id: "kafka",
      name: "Apache Kafka",
      level: 85,
      class: "STREAMING_ENGINE",
      description:
        "Building event-driven pipelines for real-time data ingestion, stream processing, and decoupled system design.",
      icon: <Database className="w-5 h-5" />,
      color: "border-primary text-primary",
    },

    postgres: {
      id: "postgres",
      name: "PostgreSQL",
      level: 80,
      class: "RELATIONAL_DB",
      description: "Complex joins, indexing, and production data management.",
      icon: <Database className="w-5 h-5" />,
      color: "border-text-primary text-text-primary",
    },
    timescale: {
      id: "timescale",
      name: "TimescaleDB",
      level: 80,
      class: "TIME_SERIES_DB",
      description:
        "Optimized storage and retrieval for high-frequency market data.",
      icon: <Database className="w-5 h-5" />,
      color: "border-text-primary text-text-primary",
    },
    sql: {
      id: "sql",
      name: "SQL",
      level: 95,
      class: "QUERY_ENGINE",
      description:
        "Writing optimized queries, joins, indexing strategies and debugging production systems by tracing complex queries.",
      icon: <Database className="w-5 h-5" />,
      color: "border-text-primary text-text-primary",
    },

    plsql: {
      id: "plsql",
      name: "PL/SQL",
      level: 90,
      class: "DB_LOGIC",
      description:
        "Debugging production systems by tracing complex queries, stored procedures, and data flow across services.",
      icon: <Database className="w-5 h-5" />,
      color: "border-text-primary text-text-primary",
    },
    docker: {
      id: "docker",
      name: "Docker",
      level: 75,
      class: "DEPLOYMENT_LAYER",
      description:
        "Containerizing backend services for consistent environments and scalable deployments.",
      icon: <Cpu className="w-5 h-5" />,
      color: "border-primary text-primary",
    },
    git: {
      id: "git",
      name: "Git",
      level: 85,
      class: "VERSION_CONTROL",
      description:
        "Managing collaborative development workflows, branching strategies, and production-safe deployments.",
      icon: <Terminal className="w-5 h-5" />,
      color: "border-primary text-primary",
    },
  };

  // 2. The Architectural Clusters
  const clusters = [
    {
      title: "CORE_RUNTIME",
      skills: [skillDict.java, skillDict.python, skillDict.c],
    },
    {
      title: "BACKEND_ARCHITECTURE",
      skills: [skillDict.spring, skillDict.rest, skillDict.kafka],
    },
    {
      title: "DATA_PERSISTENCE",
      skills: [
        skillDict.postgres,
        skillDict.timescale,
        skillDict.sql,
        skillDict.plsql,
      ],
    },
    {
      title: "SYSTEM_TOOLING",
      skills: [skillDict.docker, skillDict.git],
    },
  ];

  const [activeNode, setActiveNode] = useState(skillDict.java);

  return (
    <section
      id="skills"
      className="w-full min-h-screen px-6 md:px-24 py-24 bg-background"
    >
      <div className="mb-16 border-b border-border pb-4">
        <h2 className="font-heading text-3xl font-bold text-text-primary uppercase tracking-wider">
          <span className="text-primary mr-2">02 //</span> Skills
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8">
        {/* LEFT COLUMN: The Skill Clusters */}
        <div className="lg:col-span-7 flex flex-col gap-8">
          {clusters.map((cluster) => (
            <SkillCluster
              key={cluster.title}
              title={cluster.title}
              skills={cluster.skills}
              activeNode={activeNode}
              setActiveNode={setActiveNode}
            />
          ))}
        </div>

        {/* RIGHT COLUMN: The Terminal */}
        <div className="lg:col-span-5 flex items-start">
          <div className="sticky top-32 w-full">
            <SkillTerminal activeNode={activeNode} />
          </div>
        </div>
      </div>
    </section>
  );
}
