"use client";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";

const categories = [
  {
    name: "Frontend",
    items: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "HTML",
      "CSS",
      "JavaScript",
    ],
  },
  {
    name: "Blockchain & Web3",
    items: [
      "Blockchain Fundamentals",
      "Ethereum",
      "Solidity",
      "Smart Contracts",
      "Web3.js / Ethers.js",
      "Decentralized Applications (DApps)",
      "On-chain Access Control",
    ],
  },
  {
    name: "Tools & Platforms",
    items: [
      "Git & GitHub",
      "VS Code",
      "Vercel",
      "REST APIs",
      "Responsive Design",
      "SEO Basics",
    ],
  },
];

export default function Skills() {
  return (
    <motion.section
      id="skills"
      className="section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <SectionTitle title="Skills & Tech Stack" />
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat, idx) => (
            <motion.article
              key={cat.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="rounded-2xl border border-white/10 bg-linear-to-br from-slate-900/60 to-blue-950/30 backdrop-blur-xl p-6 shadow-xl shadow-blue-500/5 hover:shadow-2xl hover:shadow-blue-500/10 transition-all duration-300"
            >
              <h3 className="text-lg font-bold bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                {cat.name}
              </h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {cat.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-blue-800 bg-linear-to-r from-blue-950/50 to-purple-950/50 px-3 py-1 text-xs font-medium text-blue-300"
                    aria-label={`Skill: ${item}`}
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </div>
      </div>
    </motion.section>
  );
}
