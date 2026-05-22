"use client";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Star,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import Link from "next/link";

export default function Hero() {
  return (
    <section className="relative min-h-screen overflow-hidden pt-48">

      {/* BACKGROUND GRADIENTS */}
      <div className="absolute top-[-200px] left-[-100px] w-[500px] h-[500px] bg-blue-600/20 blur-[140px] rounded-full" />

      <div className="absolute bottom-[-200px] right-[-100px] w-[500px] h-[500px] bg-purple-600/20 blur-[140px] rounded-full" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        <div className="grid lg:grid-cols-2 gap-20 items-center min-h-[85vh]">

          {/* LEFT SIDE */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >

            {/* MINI BADGE */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl">

              <Sparkles size={16} className="text-blue-400" />

              <span className="text-sm text-gray-300">
                Next Generation Workspace
              </span>
            </div>

            {/* HEADLINE */}
            <h1 className="mt-8 text-6xl md:text-7xl xl:text-8xl font-bold leading-[0.95] tracking-tight">

              Future Of

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Productivity
              </span>

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 text-lg text-gray-400 leading-relaxed max-w-xl">
              Premium intelligent workspace systems crafted
              for creators, founders, developers, and modern
              digital professionals.
            </p>

            {/* BUTTONS */}
            <div className="mt-10 flex flex-wrap items-center gap-5">

              <Link href="/products">

                      <motion.button
                        whileHover={{
                          scale: 1.05,
                          boxShadow:
                            "0px 0px 40px rgba(37,99,235,0.45)",
                        }}
                        whileTap={{ scale: 0.95 }}
                        className="
                          flex items-center gap-3
                          px-8 py-4
                          rounded-full
                          bg-blue-600
                          hover:bg-blue-500
                          transition
                          text-white
                          font-semibold
                        "
                      >

                        Explore Collection

                        <ArrowRight size={18} />

                      </motion.button>

                    </Link>

              <button
                className="
                  px-8 py-4
                  rounded-full
                  border border-white/10
                  bg-white/5
                  hover:bg-white/10
                  transition
                "
              >
                View Setup
              </button>
            </div>

            {/* TRUST STATS */}
            <div className="mt-16 flex flex-wrap gap-10">

              <div>
                <h2 className="text-3xl font-bold">
                  25K+
                </h2>

                <p className="mt-2 text-gray-500">
                  Active Users
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">
                  4.9★
                </h2>

                <p className="mt-2 text-gray-500">
                  Product Rating
                </p>
              </div>

              <div>
                <h2 className="text-3xl font-bold">
                  120+
                </h2>

                <p className="mt-2 text-gray-500">
                  Countries
                </p>
              </div>

            </div>
          </motion.div>

          {/* RIGHT SIDE */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >

            {/* MAIN CARD */}
            <div
              className="
                relative
                rounded-[40px]
                border border-white/10
                bg-white/5
                backdrop-blur-2xl
                overflow-hidden
                shadow-2xl
              "
            >

              {/* IMAGE */}
              <img
                src="https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1400&auto=format&fit=crop"
                alt="workspace"
                className="w-full h-[700px] object-cover"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

              {/* PRODUCT INFO */}
              <div className="absolute bottom-8 left-8 right-8">

                <div
                  className="
                    flex items-center justify-between
                    p-6
                    rounded-3xl
                    border border-white/10
                    bg-black/30
                    backdrop-blur-xl
                  "
                >

                  <div>
                    <p className="text-sm text-gray-400">
                      Featured Product
                    </p>

                    <h3 className="mt-2 text-2xl font-bold">
                      AI Desk Pro
                    </h3>
                  </div>

                  <div className="text-right">
                    <p className="text-sm text-gray-400">
                      Starting From
                    </p>

                    <h2 className="mt-2 text-3xl font-bold text-blue-400">
                      $299
                    </h2>
                  </div>

                </div>
              </div>
            </div>

            {/* FLOATING CARD 1 */}
            <motion.div
              animate={{
                y: [0, -12, 0],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
              }}
              className="
                absolute
                -top-10
                -left-10
                p-5
                rounded-3xl
                border border-white/10
                bg-black/40
                backdrop-blur-xl
              "
            >

              <div className="flex items-center gap-4">

                <div className="p-3 rounded-2xl bg-blue-500/20">
                  <ShieldCheck className="text-blue-400" />
                </div>

                <div>
                  <h3 className="font-semibold">
                    Premium Quality
                  </h3>

                  <p className="text-sm text-gray-400 mt-1">
                    Built for creators
                  </p>
                </div>

              </div>
            </motion.div>

            {/* FLOATING CARD 2 */}
            <motion.div
              animate={{
                y: [0, 10, 0],
              }}
              transition={{
                duration: 5,
                repeat: Infinity,
              }}
              className="
                absolute
                -bottom-8
                -right-8
                p-5
                rounded-3xl
                border border-white/10
                bg-black/40
                backdrop-blur-xl
              "
            >

              <div className="flex items-center gap-3">

                <Star
                  className="text-yellow-400"
                  fill="#facc15"
                />

                <div>
                  <h3 className="font-semibold">
                    4.9 Customer Rating
                  </h3>

                  <p className="text-sm text-gray-400">
                    Trusted worldwide
                  </p>
                </div>

              </div>
            </motion.div>

          </motion.div>
        </div>
      </div>
    </section>
  );
}