"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

const products = [
  {
    id: "ai-desk-pro",
    title: "AI Desk Pro",
    subtitle: "Height-adjustable smart desk",
    price: "₹24,999",
    tag: "Best seller",
    image:
      "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "smart-light-x",
    title: "Smart Light X",
    subtitle: "Adaptive desk lighting",
    price: "₹12,499",
    tag: "New",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "wireless-hub",
    title: "Wireless Hub",
    subtitle: "Multi-device docking",
    price: "₹16,499",
    tag: "Popular",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function Products() {
  return (
    <section className="bg-white py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
              Featured
            </p>
            <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
              Shop the lineup
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/products"
              className="inline-flex items-center gap-2 text-sm font-semibold text-neutral-950 underline-offset-4 hover:underline"
            >
              View all products
              <ArrowRight size={16} />
            </Link>
          </motion.div>
        </div>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-3 lg:gap-8">
          {products.map((product, index) => (
            <Link key={product.id} href={`/products/${product.id}`} className="group block">
              <motion.article
                initial={{ opacity: 0, y: 32 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.55, delay: index * 0.08 }}
                viewport={{ once: true }}
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 bg-white px-2.5 py-1 text-xs font-semibold tracking-wide text-neutral-950 uppercase">
                    {product.tag}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-display text-lg font-semibold tracking-tight text-neutral-950">
                      {product.title}
                    </h3>
                    <p className="mt-1 text-sm text-neutral-500">{product.subtitle}</p>
                  </div>
                  <p className="font-display text-lg font-semibold text-neutral-950">
                    {product.price}
                  </p>
                </div>

                <p className="mt-4 text-sm font-medium text-neutral-950 opacity-0 transition group-hover:opacity-100">
                  View details →
                </p>
              </motion.article>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
