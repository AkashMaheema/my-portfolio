"use client";
import SectionTitle from "./SectionTitle";
import ProjectCard, { type Project } from "./ProjectCard";
import { motion } from "framer-motion";

const projects: Project[] = [
  {
    title: "Blockchain-Based Secure Data Access System",
    description:
      "A decentralized application that uses Ethereum smart contracts to manage secure, role-based access to sensitive data.",
    tech: [
      "Solidity",
      "Ethereum",
      "Web3.js",
      "Next.js",
      "Decentralized Storage",
    ],
    github: "https://github.com/akash/blockchain-secure-access",
  },
  {
    title: "Modern Portfolio with Next.js",
    description:
      "A fast and responsive personal portfolio focused on accessibility and SEO.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS"],
    github: "https://github.com/akash/portfolio",
  },
  {
    title: "UI Component Library",
    description:
      "Reusable, accessible UI components built with React and Tailwind.",
    tech: ["React", "Tailwind CSS", "TypeScript"],
    github: "https://github.com/akash/ui-library",
  },
];

export default function Projects() {
  return (
    <motion.section
      id="projects"
      className="section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <SectionTitle
          title="Projects"
          subtitle="A selection of work highlighting frontend and blockchain skills"
        />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p, idx) => (
            <motion.div
              key={p.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <ProjectCard {...p} />
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
