"use client";

import Link from "next/link";
import { motion } from "framer-motion";

const navLinks = [
  { label: "Products", href: "/products" },
  { label: "Features", href: "/features" },
  { label: "Workspace", href: "/workspace" },
  { label: "Reviews", href: "/reviews" },
];

const companyLinks = [
  { label: "Contact", href: "/contact" },
  { label: "Cart", href: "/cart" },
  { label: "Support", href: "/contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-neutral-800 bg-neutral-950 text-white">
      <div className="mx-auto max-w-7xl px-5 py-16 lg:px-8 lg:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true }}
          >
            <Link href="/" className="font-display text-2xl font-bold tracking-tight">
              TECHSTORE
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-neutral-400">
              A real tech store for desks, displays, audio, and connectivity — built for work that doesn’t quit.
            </p>
          </motion.div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              Shop
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {navLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-300 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold tracking-[0.2em] text-neutral-500 uppercase">
              Help
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-sm text-neutral-300 transition hover:text-white"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-neutral-800 pt-8 text-sm text-neutral-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 TechStore. All rights reserved.</p>
          <p>Built by Yash Patil.</p>
        </div>
      </div>
    </footer>
  );
}
