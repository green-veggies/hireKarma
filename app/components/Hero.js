"use client";

import { motion } from "framer-motion";

const fadeInUp = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-slate-900 via-slate-900 to-black" />
      <div className="relative z-10 max-w-5xl px-6 text-center">
        <motion.h1
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeInUp}
          className="text-5xl sm:text-6xl font-bold tracking-tight text-slate-100"
        >
          Land Your Dream Job Faster with AI.
        </motion.h1>
        <motion.p
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeInUp}
          className="mt-6 text-xl text-slate-400"
        >
          HireKarma analyzes your resume, runs mock interviews, and automates job applications to give you an unbeatable edge.
        </motion.p>
        <motion.div
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.6 }}
          variants={fadeInUp}
        >
          <a
            href="#features"
            className="inline-flex mt-10 items-center justify-center rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white shadow transition-colors hover:bg-blue-700"
          >
            Get Started for Free
          </a>
        </motion.div>
      </div>
      <div className="pointer-events-none absolute -inset-32 bg-[radial-gradient(ellipse_at_center,rgba(37,99,235,0.15),transparent_60%)]" />
    </section>
  );
}


