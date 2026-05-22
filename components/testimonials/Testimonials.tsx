"use client";

import { motion } from "framer-motion";
import {
  Star,
  Quote,
  BadgeCheck,
} from "lucide-react";

const reviews = [
  {
    name: "Alex Morgan",
    role: "Product Designer",
    review:
      "Absolutely transformed my workspace setup. The ecosystem feels futuristic, intelligent, and beautifully engineered.",
  },
  {
    name: "Sarah Lee",
    role: "Startup Founder",
    review:
      "The attention to detail is exceptional. Every interaction feels premium and thoughtfully crafted.",
  },
  {
    name: "David Chen",
    role: "Developer",
    review:
      "One of the cleanest productivity experiences I’ve used in years. Minimal, powerful, and modern.",
  },
];

export default function Testimonials() {
  return (
    <section className="relative py-40 overflow-hidden">

      {/* BACKGROUND EFFECTS */}
      <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-blue-500/10 blur-[160px] rounded-full" />

      <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-purple-500/10 blur-[160px] rounded-full" />

      {/* GRID OVERLAY */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* HEADER */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center"
        >

          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

            <BadgeCheck
              size={16}
              className="text-blue-400"
            />

            <span className="text-sm text-gray-300">
              Trusted By Professionals
            </span>

          </div>

          <h2 className="mt-8 text-5xl md:text-6xl xl:text-7xl font-bold leading-[1]">

            Loved By

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Modern Creators
            </span>

          </h2>

          <p className="mt-6 text-lg text-gray-400 max-w-2xl mx-auto leading-relaxed">
            Thousands of creators, founders, and digital
            professionals trust Tech store to power their
            modern workspace experience.
          </p>

        </motion.div>

        {/* TESTIMONIAL GRID */}
        <div className="grid lg:grid-cols-3 gap-8 mt-24">

          {reviews.map((review, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.8,
                delay: index * 0.15,
              }}
              viewport={{ once: true }}
              whileHover={{
                y: -12,
              }}
              className="
                group
                relative
                overflow-hidden
                rounded-[40px]
                border border-white/10
                bg-white/[0.05]
                backdrop-blur-2xl
                p-8
              "
            >

              {/* GLOW EFFECT */}
              <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/10 blur-[100px] opacity-0 group-hover:opacity-100 transition duration-700" />

              {/* QUOTE ICON */}
              <div
                className="
                  w-16 h-16
                  rounded-2xl
                  border border-white/10
                  bg-white/[0.05]
                  flex items-center justify-center
                "
              >

                <Quote
                  size={28}
                  className="text-blue-400"
                />

              </div>

              {/* STARS */}
              <div className="flex gap-1 mt-8">

                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill="#facc15"
                    className="text-yellow-400"
                  />
                ))}

              </div>

              {/* REVIEW */}
              <p className="mt-8 text-lg leading-relaxed text-gray-300">
                "{review.review}"
              </p>

              {/* PROFILE */}
              <div className="mt-12 flex items-center justify-between">

                <div className="flex items-center gap-4">

                  {/* AVATAR */}
                  <div
                    className="
                      relative
                      w-16 h-16
                      rounded-full
                      bg-gradient-to-r
                      from-blue-500
                      to-purple-500
                      flex items-center justify-center
                      text-lg font-bold
                    "
                  >

                    {review.name.charAt(0)}

                    <div className="absolute inset-0 rounded-full bg-blue-500/20 blur-xl" />

                  </div>

                  {/* INFO */}
                  <div>

                    <h3 className="text-lg font-semibold">
                      {review.name}
                    </h3>

                    <p className="text-gray-500 text-sm mt-1">
                      {review.role}
                    </p>

                  </div>
                </div>

                {/* VERIFIED */}
                <div
                  className="
                    px-3 py-2
                    rounded-full
                    border border-white/10
                    bg-white/[0.05]
                    text-xs text-gray-300
                  "
                >
                  Verified
                </div>

              </div>

            </motion.div>
          ))}

        </div>
      </div>
    </section>
  );
}