"use client";

import { motion } from "framer-motion";

export default function DashboardPreview() {
  return (
    <section id="preview" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-12 text-center">
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-100">Dashboard Preview</h2>
          <p className="mt-3 text-slate-400">A stylized glimpse of your hiring cockpit.</p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
          className="rounded-xl border border-white/10 bg-slate-800 p-4 sm:p-6"
        >
          <div className="flex gap-4">
            {/* Sidebar */}
            <div className="hidden sm:block w-40 shrink-0 rounded-lg bg-slate-900/60 p-3">
              <div className="h-8 w-24 rounded bg-slate-700/60" />
              <div className="mt-4 space-y-2">
                <div className="h-6 w-full rounded bg-slate-700/40" />
                <div className="h-6 w-3/4 rounded bg-slate-700/40" />
                <div className="h-6 w-5/6 rounded bg-slate-700/40" />
                <div className="h-6 w-2/3 rounded bg-slate-700/40" />
              </div>
            </div>

            {/* Main */}
            <div className="flex-1 space-y-4">
              {/* Top cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div className="rounded-lg bg-slate-900/60 p-4">
                  <div className="h-4 w-24 rounded bg-slate-700/60" />
                  <div className="mt-3 h-8 w-16 rounded bg-blue-600/40" />
                </div>
                <div className="rounded-lg bg-slate-900/60 p-4">
                  <div className="h-4 w-20 rounded bg-slate-700/60" />
                  <div className="mt-3 h-8 w-24 rounded bg-blue-600/40" />
                </div>
                <div className="rounded-lg bg-slate-900/60 p-4">
                  <div className="h-4 w-28 rounded bg-slate-700/60" />
                  <div className="mt-3 h-8 w-14 rounded bg-blue-600/40" />
                </div>
              </div>

              {/* Chart + List */}
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                <div className="lg:col-span-2 rounded-lg bg-slate-900/60 p-4">
                  <div className="h-4 w-28 rounded bg-slate-700/60" />
                  <div className="mt-4 h-40 rounded bg-gradient-to-r from-blue-600/30 to-blue-500/10" />
                </div>
                <div className="rounded-lg bg-slate-900/60 p-4">
                  <div className="h-4 w-24 rounded bg-slate-700/60" />
                  <div className="mt-4 space-y-2">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="h-8 w-full rounded bg-slate-700/30" />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}


