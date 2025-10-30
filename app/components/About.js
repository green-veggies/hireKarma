"use client";

import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function About() {
  return (
    <section id="about" className="py-20">
      <div className="mx-auto max-w-4xl px-6 text-center">
        <motion.h2
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeInUp}
          className="text-3xl sm:text-4xl font-bold text-slate-100"
        >
          What is HireKarma?
        </motion.h2>
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeInUp}
          className="mt-6 text-lg text-slate-400"
        >
          HireKarma is an AI-powered career platform that helps students and job seekers navigate modern hiring with confidence. From ATS-friendly resume analysis to realistic mock interviews and automated application workflows, HireKarma gives you actionable insights and tools to stand out and move faster.
        </motion.p>
      </div>
    </section>
  );
}


