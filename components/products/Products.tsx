"use client";

import Link from "next/link";

import { motion } from "framer-motion";

import {
  ArrowUpRight,
  ShoppingBag,
  Star,
} from "lucide-react";

const products = [
  {
    id: "ai-desk-pro",

    title: "AI Desk Pro",

    subtitle:
      "Intelligent workspace ecosystem",

    price: "$299",

    tag: "Best Seller",

    image:
      "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: "smart-light-x",

    title: "Smart Light X",

    subtitle:
      "Adaptive ambient lighting",

    price: "$149",

    tag: "New Launch",

    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: "wireless-hub",

    title: "Wireless Hub",

    subtitle:
      "Future-ready connectivity",

    price: "$199",

    tag: "Premium",

    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function Products() {
  return (
    <section className="relative py-40 overflow-hidden">

      {/* BACKGROUND */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[160px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[160px] rounded-full" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

        {/* HEADER */}
        <div className="flex flex-col lg:flex-row items-end justify-between gap-10">

          <motion.div
            initial={{
              opacity: 0,
              y: 40,
            }}
            whileInView={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              duration: 0.8,
            }}
            viewport={{
              once: true,
            }}
          >

            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

              <ShoppingBag
                size={16}
                className="text-blue-400"
              />

              <span className="text-sm text-gray-300">
                Featured Collection
              </span>

            </div>

            {/* TITLE */}
            <h2 className="mt-8 text-5xl md:text-6xl xl:text-7xl font-bold leading-[1]">

              Crafted For

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Digital Creators
              </span>

            </h2>

          </motion.div>

          {/* DESCRIPTION */}
          <motion.p
            initial={{
              opacity: 0,
              y: 40,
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
            className="max-w-md text-gray-400 leading-relaxed text-lg"
          >
            Premium workspace systems engineered
            for productivity, creativity, and
            modern digital performance.
          </motion.p>

        </div>

        {/* PRODUCT GRID */}
        <div className="grid lg:grid-cols-3 gap-8 mt-24">

          {products.map((product, index) => (

            <Link
              key={product.id}
              href={`/products/${product.id}`}
              className="block"
            >

              <motion.div
                initial={{
                  opacity: 0,
                  y: 80,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  duration: 0.8,
                  delay: index * 0.15,
                }}
                viewport={{
                  once: true,
                }}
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
                  cursor-pointer
                "
              >

                {/* GLOW */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition duration-700" />

                {/* IMAGE */}
                <div className="relative overflow-hidden">

                  <img
                    src={product.image}
                    alt={product.title}
                    className="
                      h-[500px]
                      w-full
                      object-cover
                      group-hover:scale-110
                      transition duration-700
                    "
                  />

                  {/* OVERLAY */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />

                  {/* TAG */}
                  <div className="absolute top-6 left-6">

                    <div
                      className="
                        px-4 py-2
                        rounded-full
                        border border-white/10
                        bg-black/40
                        backdrop-blur-xl
                        text-sm
                      "
                    >
                      {product.tag}
                    </div>

                  </div>

                  {/* ARROW */}
                  <motion.div
                    whileHover={{
                      scale: 1.08,
                    }}
                    className="
                      absolute top-6 right-6
                      w-14 h-14
                      rounded-2xl
                      border border-white/10
                      bg-black/40
                      backdrop-blur-xl
                      flex items-center justify-center
                    "
                  >

                    <ArrowUpRight size={22} />

                  </motion.div>

                  {/* BOTTOM CONTENT */}
                  <div className="absolute bottom-6 left-6 right-6">

                    <div
                      className="
                        p-6
                        rounded-[28px]
                        border border-white/10
                        bg-black/30
                        backdrop-blur-2xl
                      "
                    >

                      {/* RATING */}
                      <div className="flex items-center gap-2 mb-5">

                        <Star
                          size={18}
                          fill="#facc15"
                          className="text-yellow-400"
                        />

                        <p className="text-sm text-gray-300">
                          4.9 Premium Rating
                        </p>

                      </div>

                      {/* TITLE */}
                      <h3 className="text-3xl font-bold">
                        {product.title}
                      </h3>

                      {/* SUBTITLE */}
                      <p className="mt-3 text-gray-400">
                        {product.subtitle}
                      </p>

                      {/* PRICE */}
                      <div className="mt-8 flex items-center justify-between">

                        <div>

                          <p className="text-sm text-gray-500">
                            Starting From
                          </p>

                          <h2 className="mt-2 text-3xl font-bold text-blue-400">
                            {product.price}
                          </h2>

                        </div>

                        {/* BUTTON */}
                        <button
                          className="
                            px-6 py-3
                            rounded-full
                            bg-white
                            text-black
                            font-medium
                            hover:bg-blue-500
                            hover:text-white
                            transition
                          "
                        >
                          View
                        </button>

                      </div>

                    </div>
                  </div>
                </div>

              </motion.div>

            </Link>

          ))}

        </div>
      </div>
    </section>
  );
}