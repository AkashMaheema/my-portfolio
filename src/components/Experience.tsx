"use client";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";

export default function Experience() {
  return (
    <motion.section
      id="experience"
      className="section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <SectionTitle title="Experience & Learning" />
        <div className="rounded-2xl border border-white/10 bg-linear-to-br from-slate-900/60 to-blue-950/30 backdrop-blur-xl p-6 md:p-8 shadow-xl shadow-blue-500/5 grid gap-4">
          <p className="text-lg text-slate-300 leading-relaxed">
            I'm a self-taught developer who learns by building. Real-world
            projects have helped me develop strong problem-solving skills and a
            solid understanding of modern web development.
          </p>
          <p className="text-lg text-slate-300 leading-relaxed">
            I focus on writing maintainable, readable code and delivering
            performant experiences. Continuous learning keeps me sharp and
            adaptable.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
