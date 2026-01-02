"use client";
import Link from "next/link";
import { motion } from "framer-motion";

export type Project = {
  title: string;
  description: string;
  tech: string[];
  github?: string;
};

export default function ProjectCard({
  title,
  description,
  tech,
  github,
}: Project) {
  return (
    <motion.article
      whileHover={{ scale: 1.03, y: -5 }}
      transition={{ duration: 0.3 }}
      className="rounded-2xl border border-white/10 bg-linear-to-br from-slate-900/60 to-purple-950/30 backdrop-blur-xl p-6 shadow-xl shadow-blue-500/5 hover:shadow-2xl hover:shadow-purple-500/20 hover:border-purple-800 transition-shadow duration-300"
    >
      {" "}
      <h3 className="text-xl font-bold tracking-tight bg-linear-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
        {title}
      </h3>
      <p className="mt-2 text-base text-slate-300 leading-relaxed">
        {description}
      </p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {tech.map((t) => (
          <li
            key={t}
            className="rounded-full border border-blue-800 bg-linear-to-r from-blue-950/50 to-purple-950/50 px-3 py-1 text-xs font-medium text-blue-300"
            aria-label={`Technology: ${t}`}
          >
            {t}
          </li>
        ))}
      </ul>
      {github ? (
        <Link
          href={github}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex text-sm font-medium text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400 transition-colors"
          aria-label={`View ${title} on GitHub`}
        >
          View on GitHub
        </Link>
      ) : null}
    </motion.article>
  );
}
