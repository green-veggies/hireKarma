"use client";

import { motion } from "framer-motion";

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { staggerChildren: 0.12 }
  }
};

const item = {
  hidden: { opacity: 0, y: 16 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } }
};

const features = [
  {
    title: "Resume ATS Analysis",
    description:
      "Scan your resume for ATS compatibility and get clear, prioritized fixes to pass automated screens.",
  },
  {
    title: "Mock Test",
    description:
      "Practice realistic interviews with targeted feedback on content, delivery, and structure.",
  },
  {
    title: "Job Scraper",
    description:
      "Discover fresh openings across the web and track roles that match your profile.",
  },
  {
    title: "Auto Apply",
    description:
      "Automate tailored applications with role-specific resumes and smart cover letters.",
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Features</h2>
          <p className="mt-3 text-slate-400">Everything you need to apply with confidence.</p>
        </div>
        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {features.map((f) => (
            <motion.div
              key={f.title}
              variants={item}
              className="rounded-lg p-6 bg-slate-800/50 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-colors"
            >
              <h3 className="text-xl font-semibold text-slate-100">{f.title}</h3>
              <p className="mt-3 text-slate-400">{f.description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}


