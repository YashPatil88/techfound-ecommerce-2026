"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Globe,
  Star,
  Sparkles,
} from "lucide-react";

const stats = [
  {
    icon: ShieldCheck,
    number: "25K+",
    title: "Active Customers",
    desc: "Trusted by creators and professionals worldwide.",
  },
  {
    icon: Star,
    number: "4.9★",
    title: "Average Rating",
    desc: "Premium experiences with exceptional satisfaction.",
  },
  {
    icon: Globe,
    number: "120+",
    title: "Countries Served",
    desc: "Modern workspace systems across global markets.",
  },
  {
    icon: Sparkles,
    number: "99%",
    title: "Customer Satisfaction",
    desc: "Built with quality, precision, and innovation.",
  },
];

export default function Trust() {
  return (
    <section className="relative py-36 overflow-hidden">

      {/* BACKGROUND GLOW */}
      <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-blue-500/10 blur-[140px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-purple-500/10 blur-[140px] rounded-full" />

      {/* GRID OVERLAY */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* SECTION HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <p className="uppercase tracking-[5px] text-blue-400 text-sm">
            Trusted Worldwide
          </p>

          <h2 className="mt-6 text-5xl md:text-6xl font-bold leading-tight">

            Built For The

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Future Workspace
            </span>

          </h2>

          <p className="mt-6 text-gray-400 max-w-2xl mx-auto leading-relaxed text-lg">
            Premium intelligent workspace systems crafted
            for creators, founders, developers, and modern
            digital professionals.
          </p>

        </motion.div>

        {/* CARDS */}
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 mt-24">

          {stats.map((item, index) => {
            const Icon = item.icon;

            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 60 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -10,
                  scale: 1.02,
                }}
                className="
                  relative
                  overflow-hidden
                  rounded-[32px]
                  border border-white/10
                  bg-white/[0.05]
                  backdrop-blur-2xl
                  p-8
                  group
                "
              >

                {/* CARD GLOW */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 blur-[80px] opacity-0 group-hover:opacity-100 transition duration-700" />

                {/* ICON */}
                <div
                  className="
                    w-16 h-16
                    rounded-2xl
                    border border-white/10
                    bg-white/[0.05]
                    flex items-center justify-center
                  "
                >

                  <Icon
                    className="text-blue-400"
                    size={28}
                  />

                </div>

                {/* NUMBER */}
                <h2 className="mt-10 text-5xl font-bold text-white">
                  {item.number}
                </h2>

                {/* TITLE */}
                <h3 className="mt-5 text-2xl font-semibold">
                  {item.title}
                </h3>

                {/* DESCRIPTION */}
                <p className="mt-4 text-gray-400 leading-relaxed">
                  {item.desc}
                </p>

              </motion.div>
            );
          })}

        </div>
      </div>
    </section>
  );
}