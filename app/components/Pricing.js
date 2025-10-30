"use client";

import { motion } from "framer-motion";

const tiers = [
  {
    name: "Free",
    price: "$0/mo",
    features: [
      "Basic ATS scan",
      "Limited mock interviews",
      "Track up to 5 jobs",
    ],
    highlight: false,
  },
  {
    name: "Premium",
    price: "$10/mo",
    features: [
      "Advanced ATS analysis",
      "Unlimited mock interviews",
      "Job scraping + auto apply",
      "Priority support",
    ],
    highlight: true,
  },
];

export default function Pricing() {
  return (
    <section id="pricing" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Pricing</h2>
          <p className="mt-3 text-slate-400">Start free. Upgrade when you’re ready.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {tiers.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`rounded-lg p-6 border bg-slate-800/50 backdrop-blur-sm transition-all ${
                t.highlight
                  ? "border-blue-500/40 shadow-[0_0_0_1px_rgba(59,130,246,0.2)] hover:shadow-[0_0_0_2px_rgba(59,130,246,0.3)]"
                  : "border-white/10 hover:border-white/20"
              }`}
            >
              <div className="flex items-baseline justify-between">
                <h3 className="text-2xl font-semibold text-slate-100">{t.name}</h3>
                <div className="text-xl text-slate-300">{t.price}</div>
              </div>
              <ul className="mt-6 space-y-2 text-slate-400">
                {t.features.map((f) => (
                  <li key={f} className="flex items-center gap-2">
                    <span className="inline-block h-1.5 w-1.5 rounded-full bg-blue-500" />
                    {f}
                  </li>
                ))}
              </ul>
              <a
                href="#"
                className={`mt-8 inline-flex w-full items-center justify-center rounded-lg px-4 py-2 font-semibold transition-colors ${
                  t.highlight
                    ? "bg-blue-600 text-white hover:bg-blue-700"
                    : "bg-slate-700 text-slate-200 hover:bg-slate-600"
                }`}
              >
                {t.highlight ? "Go Premium" : "Get Started"}
              </a>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}


