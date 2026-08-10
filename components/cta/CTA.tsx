"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function CTA() {
  return (
    <section className="bg-neutral-950 py-20 text-white lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between"
        >
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-wide text-neutral-400 uppercase">
              Ready when you are
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Build your setup. Ship today.
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-400 lg:text-lg">
              Free returns within 30 days. Two-year warranty on every product in the store.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
            >
              Browse store
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center border border-white/30 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              Talk to us
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
