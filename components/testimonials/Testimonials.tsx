"use client";

import { motion } from "framer-motion";

const reviews = [
  {
    name: "Alex Morgan",
    role: "Product Designer",
    review:
      "Clean setup, solid build. The desk and hub feel like something you’d find in a real flagship store — not a gimmick site.",
  },
  {
    name: "Sarah Lee",
    role: "Startup Founder",
    review:
      "Ordered monitors and headphones for the team. Fast shipping, clear specs, and everything matched what was listed.",
  },
  {
    name: "David Chen",
    role: "Developer",
    review:
      "Finally a tech shop that keeps the noise down. Products work, checkout is simple, warranty is straightforward.",
  },
];

export default function Testimonials() {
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
            Reviews
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl lg:text-5xl">
            From people who actually use the gear
          </h2>
        </motion.div>

        <div className="mt-12 grid gap-px bg-neutral-200 lg:mt-16 lg:grid-cols-3">
          {reviews.map((review, index) => (
            <motion.blockquote
              key={review.name}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              viewport={{ once: true }}
              className="flex flex-col bg-neutral-50 p-8 lg:p-10"
            >
              <p className="flex-1 text-base leading-relaxed text-neutral-700 lg:text-lg">
                “{review.review}”
              </p>
              <footer className="mt-8 border-t border-neutral-200 pt-6">
                <cite className="font-display not-italic text-base font-semibold text-neutral-950">
                  {review.name}
                </cite>
                <p className="mt-1 text-sm text-neutral-500">{review.role}</p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
