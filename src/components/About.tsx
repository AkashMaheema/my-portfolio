"use client";
import SectionTitle from "./SectionTitle";
import { motion } from "framer-motion";

export default function About() {
  return (
    <motion.section
      id="about"
      className="section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <SectionTitle title="About Me" />
        <div className="rounded-2xl border border-white/10 bg-linear-to-br from-slate-900/60 to-blue-950/30 backdrop-blur-xl p-6 md:p-8 grid gap-4 shadow-xl shadow-blue-500/5">
          <p className="text-lg text-slate-300 leading-relaxed">
            I'm Akash Maheema, a web developer focused on building modern,
            responsive applications that are fast, accessible, and delightful to
            use. I care deeply about clean code, performance, and thoughtful
            UI/UX.
          </p>
          <p className="text-slate-300 leading-relaxed">
            I have hands-on experience with Blockchain & Web3, and I enjoy
            exploring how decentralized technologies can create secure,
            transparent solutions. I'm constantly learning and experimenting to
            improve my craft.
          </p>
        </div>
      </div>
    </motion.section>
  );
}
