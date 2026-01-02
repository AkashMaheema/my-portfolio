"use client";
import Link from "next/link";
import { motion } from "framer-motion";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1] as any,
    },
  },
};

export default function Hero() {
  return (
    <section id="hero" className="section hero">
      <motion.div
        className="container"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-6xl font-bold tracking-tight bg-linear-to-r from-blue-600 via-purple-600 to-blue-600 bg-clip-text text-transparent animate-gradient"
        >
          Hi, I'm Akash Maheema
        </motion.h1>
        <motion.p
          variants={itemVariants}
          className="mt-4 text-xl text-slate-300"
        >
          Web Developer · Next.js · React · Blockchain
        </motion.p>
        <motion.ul
          variants={itemVariants}
          className="mt-4 flex flex-wrap gap-2"
          aria-label="Key focus areas"
        >
          {["Frontend", "Modern Web Apps", "Blockchain", "Web3"].map((chip) => (
            <li
              key={chip}
              className="rounded-full border border-blue-800 bg-linear-to-r from-blue-950 to-purple-950 px-4 py-1.5 text-sm font-medium text-blue-300 shadow-sm"
            >
              {chip}
            </li>
          ))}
        </motion.ul>
        <motion.p
          variants={itemVariants}
          className="mt-4 max-w-2xl text-slate-400"
        >
          I build modern, performant web applications with a focus on clean
          code, accessibility, and great user experiences. I'm passionate about
          Blockchain & Web3 and enjoy bringing decentralized concepts to
          real-world products.
        </motion.p>
        <motion.div
          variants={itemVariants}
          className="mt-8 flex flex-wrap gap-4"
        >
          <Link
            href="#projects"
            className="inline-flex items-center rounded-lg bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3 text-base font-semibold text-white shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="View projects"
          >
            View Projects
          </Link>
          <Link
            href="#contact"
            className="inline-flex items-center rounded-lg border-2 border-blue-400 px-6 py-3 text-base font-semibold text-blue-400 hover:bg-blue-950/30 transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600"
            aria-label="Contact Akash Maheema"
          >
            Contact Me
          </Link>
        </motion.div>
      </motion.div>
    </section>
  );
}
