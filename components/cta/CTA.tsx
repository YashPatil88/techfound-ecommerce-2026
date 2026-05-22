"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
} from "lucide-react";

export default function CTA() {
  return (
    <section className="relative py-40 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[160px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[160px] rounded-full" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      <motion.div
        initial={{
          opacity: 0,
          y: 60,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        viewport={{
          once: true,
        }}
        className="max-w-6xl mx-auto px-6 lg:px-8 relative z-10"
      >

        {/* MAIN CARD */}
        <div
          className="
            relative
            overflow-hidden
            rounded-[48px]
            border border-white/10
            bg-white/[0.05]
            backdrop-blur-2xl
            p-10 md:p-16 lg:p-20
            text-center
          "
        >

          {/* INNER LIGHT */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[400px] h-[200px] bg-blue-500/10 blur-[120px]" />

          {/* BADGE */}
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

            <Sparkles
              size={16}
              className="text-blue-400"
            />

            <span className="text-sm text-gray-300">
              Next Generation Workspace
            </span>

          </div>

          {/* TITLE */}
          <h2 className="mt-10 text-5xl md:text-6xl xl:text-7xl font-bold leading-[1]">

            Upgrade Your

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Digital Workspace
            </span>

          </h2>

          {/* DESCRIPTION */}
          <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-3xl mx-auto">
            Discover premium intelligent workspace systems
            crafted for creators, founders, developers,
            and modern digital professionals.
          </p>

          {/* BUTTONS */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-5">

            {/* PRIMARY BUTTON */}
            <motion.button
              whileHover={{
                scale: 1.05,
                boxShadow:
                  "0px 0px 40px rgba(37,99,235,0.45)",
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                flex items-center gap-3
                px-8 py-4
                rounded-full
                bg-gradient-to-r
                from-blue-600
                to-purple-600
                hover:opacity-90
                transition
                text-white
                font-semibold
              "
            >

              Shop Collection

              <ArrowUpRight size={18} />

            </motion.button>

            {/* SECONDARY BUTTON */}
            <motion.button
              whileHover={{
                scale: 1.03,
              }}
              whileTap={{
                scale: 0.95,
              }}
              className="
                px-8 py-4
                rounded-full
                border border-white/10
                bg-white/[0.05]
                hover:bg-white/[0.08]
                transition
              "
            >
              Explore Workspace
            </motion.button>

          </div>

          {/* STATS */}
          <div className="mt-16 flex flex-wrap items-center justify-center gap-6">

            {/* CARD */}
            <div
              className="
                flex items-center gap-3
                px-6 py-4
                rounded-2xl
                border border-white/10
                bg-white/[0.05]
              "
            >

              <ShieldCheck
                size={20}
                className="text-blue-400"
              />

              <div className="text-left">

                <h3 className="font-semibold">
                  Premium Quality
                </h3>

                <p className="text-sm text-gray-400">
                  Built for creators
                </p>

              </div>

            </div>

            {/* CARD */}
            <div
              className="
                flex items-center gap-3
                px-6 py-4
                rounded-2xl
                border border-white/10
                bg-white/[0.05]
              "
            >

              <Sparkles
                size={20}
                className="text-purple-400"
              />

              <div className="text-left">

                <h3 className="font-semibold">
                  Intelligent Systems
                </h3>

                <p className="text-sm text-gray-400">
                  Future-ready ecosystem
                </p>

              </div>

            </div>

          </div>

        </div>
      </motion.div>
    </section>
  );
}