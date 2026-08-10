"use client";

import { motion } from "framer-motion";

const features = [
  {
    number: "01",
    title: "Quality Products",
    description: "Curated technology for modern workspaces.",
  },
  {
    number: "02",
    title: "Simple Experience",
    description: "Find products quickly through a clean shopping interface.",
  },
  {
    number: "03",
    title: "Secure & Reliable",
    description: "Designed with a focus on a dependable e-commerce experience.",
  },
  {
    number: "04",
    title: "Built for Everyone",
    description: "Responsive experience across devices.",
  },
];

export default function WhyChoose() {
  return (
    <section className="border-y border-neutral-200 bg-neutral-50 py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-5 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-2xl"
        >
          <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
            Why choose us
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            Built around the details
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-px bg-neutral-200 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          {features.map((feature, index) => (
            <motion.div
              key={feature.number}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="bg-neutral-50 p-8 lg:p-10"
            >
              <p className="font-display text-2xl font-bold tracking-tight text-neutral-300">
                {feature.number}
              </p>
              <h3 className="font-display mt-3 text-lg font-semibold tracking-tight text-neutral-950">
                {feature.title}
              </h3>
              <p className="mt-2 text-base leading-relaxed text-neutral-600 lg:text-lg">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
