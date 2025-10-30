"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const faqs = [
  {
    q: "How accurate is the ATS analysis?",
    a: "We benchmark against common ATS heuristics and continuously improve with user feedback.",
  },
  {
    q: "Can I cancel anytime?",
    a: "Yes. Your subscription is managed monthly and can be cancelled anytime.",
  },
  {
    q: "Do you store my resumes?",
    a: "Resumes are processed securely. You can delete them from your dashboard at any time.",
  },
  {
    q: "Is there a student discount?",
    a: "Yes, eligible students receive 30% off the Premium plan.",
  },
  {
    q: "Is Auto Apply safe?",
    a: "We use rate-limited, human-like workflows and never submit without your review.",
  },
];

function FAQItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-slate-700">
      <button
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between py-4 text-left"
      >
        <span className="text-slate-200 font-medium">{q}</span>
        <span className="text-slate-400">{open ? "−" : "+"}</span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden"
          >
            <div className="pb-4 text-slate-400">{a}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FAQ() {
  return (
    <section id="faq" className="py-24">
      <div className="mx-auto max-w-3xl px-6">
        <div className="mb-8 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">FAQ</h2>
          <p className="mt-3 text-slate-400">Answers to common questions.</p>
        </div>
        <div>
          {faqs.map((f) => (
            <FAQItem key={f.q} q={f.q} a={f.a} />
          ))}
        </div>
      </div>
    </section>
  );
}


