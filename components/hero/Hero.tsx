"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-[100svh] overflow-hidden bg-neutral-950 pt-16 lg:pt-[72px]">
      {/* Full-bleed product plane */}
      <motion.div
        initial={{ scale: 1.06, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=2000&auto=format&fit=crop"
          alt="Modern tech workspace with monitor and desk setup"
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-black/25" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-black/30" />
      </motion.div>

      <div className="relative z-10 mx-auto flex min-h-[calc(100svh-4rem)] max-w-7xl flex-col justify-end px-5 pb-16 pt-24 lg:min-h-[calc(100svh-72px)] lg:justify-center lg:px-8 lg:pb-24 lg:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-2xl"
        >
          <p className="font-display text-sm font-semibold tracking-[0.28em] text-white/70 uppercase">
            TechStore
          </p>

          <h1 className="font-display mt-5 text-5xl leading-[0.95] font-bold tracking-tight text-white sm:text-6xl md:text-7xl lg:text-8xl">
            Gear that works as hard as you do.
          </h1>

          <p className="mt-6 max-w-md text-base leading-relaxed text-white/70 sm:text-lg">
            Monitors, keyboards, audio, and smart desk systems — curated for builders and teams.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
            >
              Shop products
              <ArrowRight size={16} />
            </Link>
            <Link
              href="/workspace"
              className="inline-flex items-center gap-2 border border-white/40 px-7 py-3.5 text-sm font-semibold text-white transition hover:border-white hover:bg-white/10"
            >
              View setups
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
