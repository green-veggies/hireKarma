"use client";

import { motion } from "framer-motion";

const steps = [
  { num: "01", title: "Upload Your Resume", desc: "Drag & drop your resume to get started." },
  { num: "02", title: "Get AI-Powered Insights", desc: "Receive prioritized suggestions and practice interviews." },
  { num: "03", title: "Apply with Confidence", desc: "Track roles and automate tailored applications." },
];

export default function HowItWorks() {
  return (
    <section id="how" className="py-24">
      <div className="mx-auto max-w-5xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">How It Works</h2>
          <p className="mt-3 text-slate-400">Three simple steps to land interviews faster.</p>
        </div>

        <div className="relative">
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-slate-700 md:block" />
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((s, i) => (
              <motion.div
                key={s.num}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative rounded-lg border border-white/10 bg-slate-800/50 backdrop-blur-sm p-6"
              >
                <div className="text-blue-500 font-bold text-2xl">{s.num}</div>
                <h3 className="mt-2 text-xl font-semibold text-slate-100">{s.title}</h3>
                <p className="mt-2 text-slate-400">{s.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}


