"use client";

import Link from "next/link";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingBag, Menu, X, Search } from "lucide-react";

const navItems = [
  { label: "Products", href: "/products" },
  { label: "Features", href: "/features" },
  { label: "Workspace", href: "/workspace" },
  { label: "Reviews", href: "/reviews" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="fixed top-0 left-0 right-0 z-50 border-b border-neutral-200 bg-white/90 backdrop-blur-md"
      >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-5 lg:h-[72px] lg:px-8">
          <div className="flex items-center gap-12">
            <Link href="/" className="font-display text-xl font-bold tracking-tight text-neutral-950 lg:text-2xl">
              TECHSTORE
            </Link>

            <nav className="hidden items-center gap-8 lg:flex">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="text-sm font-medium text-neutral-600 transition hover:text-neutral-950"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <button
              type="button"
              aria-label="Search"
              className="hidden h-10 w-10 items-center justify-center text-neutral-700 transition hover:text-neutral-950 md:flex"
            >
              <Search size={18} strokeWidth={1.75} />
            </button>

            <Link
              href="/cart"
              className="flex h-10 items-center gap-2 px-2 text-sm font-medium text-neutral-700 transition hover:text-neutral-950 sm:px-3"
            >
              <ShoppingBag size={18} strokeWidth={1.75} />
              <span className="hidden sm:inline">Cart</span>
            </Link>

            <Link
              href="/products"
              className="hidden items-center bg-neutral-950 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-neutral-800 sm:inline-flex"
            >
              Shop
            </Link>

            <button
              type="button"
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              onClick={() => setMenuOpen(!menuOpen)}
              className="flex h-10 w-10 items-center justify-center text-neutral-950 lg:hidden"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-16 z-40 border-b border-neutral-200 bg-white lg:hidden"
          >
            <div className="flex flex-col gap-1 px-5 py-6">
              {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="py-3 text-lg font-medium text-neutral-800"
                >
                  {item.label}
                </Link>
              ))}
              <Link
                href="/cart"
                onClick={() => setMenuOpen(false)}
                className="mt-2 flex items-center gap-2 border-t border-neutral-200 py-4 text-neutral-800"
              >
                <ShoppingBag size={18} />
                Cart
              </Link>
              <Link
                href="/products"
                onClick={() => setMenuOpen(false)}
                className="mt-2 bg-neutral-950 py-3.5 text-center text-sm font-medium text-white"
              >
                Shop Now
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
