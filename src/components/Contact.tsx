"use client";
import Link from "next/link";
import SectionTitle from "./SectionTitle";
import { useState } from "react";
import { motion } from "framer-motion";

export default function Contact() {
  const [status, setStatus] = useState<
    "idle" | "sending" | "success" | "error"
  >("idle");
  const [message, setMessage] = useState<string>("");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);
    setStatus("sending");
    setMessage("");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        body: formData,
      });
      const json = await res.json();
      if (json?.ok) {
        setStatus("success");
        setMessage("Thanks! Your message has been sent.");
        form.reset();
      } else {
        setStatus("error");
        setMessage("Sorry, something went wrong. Please try again.");
      }
    } catch {
      setStatus("error");
      setMessage("Network error. Please try again.");
    }
  }

  return (
    <motion.section
      id="contact"
      className="section"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.6, ease: "easeOut" }}
    >
      <div className="container">
        <SectionTitle title="Contact" />
        <form
          onSubmit={onSubmit}
          className="grid gap-4 sm:max-w-lg mx-auto rounded-2xl border border-white/10 bg-linear-to-br from-slate-900/60 to-purple-950/30 backdrop-blur-xl p-6 md:p-8 shadow-xl shadow-blue-500/10"
          aria-label="Contact form"
        >
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-300">Name</span>
            <input
              type="text"
              name="name"
              required
              placeholder="Your name"
              className="rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all outline-none"
              aria-label="Your name"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-300">Email</span>
            <input
              type="email"
              name="email"
              required
              placeholder="you@example.com"
              className="rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all outline-none"
              aria-label="Your email"
            />
          </label>
          <label className="grid gap-2">
            <span className="text-sm font-semibold text-slate-300">
              Message
            </span>
            <textarea
              name="message"
              required
              rows={5}
              placeholder="How can I help?"
              className="rounded-lg border border-slate-700 bg-slate-900/50 px-4 py-2.5 text-slate-100 placeholder:text-slate-500 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/30 transition-all outline-none"
              aria-label="Your message"
            />
          </label>
          <button
            type="submit"
            disabled={status === "sending"}
            className="mt-2 inline-flex items-center justify-center rounded-lg bg-linear-to-r from-blue-600 to-purple-600 px-6 py-3 text-base font-semibold text-white shadow-xl shadow-blue-500/30 hover:shadow-2xl hover:shadow-blue-500/40 transition-all duration-300 hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
            aria-label="Send message"
          >
            {status === "sending" ? "Sending…" : "Send Message"}
          </button>
        </form>
        <div role="status" aria-live="polite" className="mt-4 max-w-lg mx-auto">
          {status === "success" && (
            <p className="rounded-lg border border-green-800 bg-green-950/30 px-4 py-3 text-sm text-green-300">
              {message}
            </p>
          )}
          {status === "error" && (
            <p className="rounded-lg border border-red-800 bg-red-950/30 px-4 py-3 text-sm text-red-300">
              {message}
            </p>
          )}
        </div>
        <div className="mt-6 flex items-center gap-4">
          <Link
            href="https://github.com/akash"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400 transition-colors"
            aria-label="GitHub profile"
          >
            GitHub
          </Link>
          <Link
            href="https://www.linkedin.com/in/akash"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-blue-400 underline decoration-blue-400/30 underline-offset-4 hover:decoration-blue-400 transition-colors"
            aria-label="LinkedIn profile"
          >
            LinkedIn
          </Link>
        </div>
        <p className="mt-6 text-sm text-slate-400">
          Prefer email? Reach me at{" "}
          <span className="font-medium text-slate-300">akash@example.com</span>.
        </p>
      </div>
    </motion.section>
  );
}
