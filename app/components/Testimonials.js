"use client";

import { motion } from "framer-motion";

const testimonials = [
  {
    quote:
      "HireKarma helped me tailor my resume for each role and I landed three interviews in a week!",
    name: "Sarah J.",
    stars: 5,
  },
  {
    quote:
      "The mock interviews felt real. The feedback was insanely useful for my confidence.",
    name: "Aman K.",
    stars: 5,
  },
  {
    quote:
      "Job scraping + auto apply saved me hours every day. Total game changer.",
    name: "Liu W.",
    stars: 5,
  },
];

function Stars({ count = 5 }) {
  return (
    <div className="text-yellow-400">{"★".repeat(count)}{"☆".repeat(Math.max(0, 5 - count))}</div>
  );
}

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Loved by Students</h2>
          <p className="mt-3 text-slate-400">Real stories from real candidates.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="rounded-lg p-6 bg-slate-800/50 backdrop-blur-sm border border-white/10 hover:border-white/20 transition-colors"
            >
              <Stars count={t.stars} />
              <p className="mt-4 text-slate-300">“{t.quote}”</p>
              <div className="mt-4 text-sm text-slate-400">{t.name}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


