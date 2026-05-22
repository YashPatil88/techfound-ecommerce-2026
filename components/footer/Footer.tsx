"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Globe,
  BadgeCheck,
} from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative pt-24 pb-10 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute left-0 top-0 w-[300px] h-[300px] bg-blue-500/10 blur-[120px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-[300px] h-[300px] bg-purple-500/10 blur-[120px] rounded-full" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* MAIN FOOTER */}
        <div
          className="
            rounded-[36px]
            border border-white/10
            bg-white/[0.05]
            backdrop-blur-2xl
            p-8 lg:p-12
          "
        >

          <div className="grid lg:grid-cols-2 gap-14">

            {/* LEFT */}
            <div>

              {/* LOGO */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="inline-block"
              >
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight">

                  TechFound

                  <span
                    className="
                      text-transparent
                      bg-clip-text
                      bg-gradient-to-r
                      from-blue-400
                      to-purple-400
                    "
                  >
                    {" "}
                    Technologies
                  </span>

                </h2>
              </motion.div>

              {/* TEXT */}
              <p className="mt-5 text-gray-400 leading-relaxed max-w-lg">
                Building futuristic digital experiences,
                modern applications, and premium web systems.
              </p>

              {/* SOCIAL */}
              <div className="flex items-center gap-4 mt-8">

                {[Globe, BadgeCheck].map((Icon, index) => (
                  <motion.button
                    key={index}
                    whileHover={{
                      scale: 1.05,
                      y: -2,
                    }}
                    whileTap={{
                      scale: 0.95,
                    }}
                    className="
                      w-11 h-11
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.05]
                      flex items-center justify-center
                      hover:bg-blue-600
                      transition
                    "
                  >
                    <Icon size={18} />
                  </motion.button>
                ))}

              </div>
            </div>

            {/* RIGHT */}
            <div className="grid grid-cols-2 gap-10">

              {/* LINKS */}
              <div>

                <h3 className="text-lg font-semibold">
                  Navigation
                </h3>

                <div className="mt-6 flex flex-col gap-4 text-gray-400">

                  {[
                    "Products",
                    "Features",
                    "Workspace",
                    "Reviews",
                  ].map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="
                        flex items-center gap-2
                        hover:text-white
                        transition
                      "
                    >
                      {item}

                      <ArrowUpRight size={14} />
                    </a>
                  ))}

                </div>
              </div>

              {/* COMPANY */}
              <div>

                <h3 className="text-lg font-semibold">
                  Company
                </h3>

                <div className="mt-6 flex flex-col gap-4 text-gray-400">

                  {[
                    "About",
                    "Privacy",
                    "Terms",
                    "Support",
                  ].map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="
                        flex items-center gap-2
                        hover:text-white
                        transition
                      "
                    >
                      {item}

                      <ArrowUpRight size={14} />
                    </a>
                  ))}

                </div>
              </div>

            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-8 flex flex-col lg:flex-row items-center justify-between gap-4 text-gray-500 text-sm">

          <p>
            © 2026 TechFound Technologies Pvt Ltd.
          </p>

          <div className="flex items-center gap-6">

            <a
              href="#"
              className="hover:text-white transition"
            >
              Privacy
            </a>

            <a
              href="#"
              className="hover:text-white transition"
            >
              Terms
            </a>

          </div>
        </div>
      </div>
    </footer>
  );
}