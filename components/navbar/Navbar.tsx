"use client";

import Link from "next/link";

import { useState } from "react";

import {
  motion,
  AnimatePresence,
} from "framer-motion";

import {
  ShoppingBag,
  Menu,
  X,
  Search,
} from "lucide-react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] =
    useState(false);

  const navItems = [
  {
    label: "Products",
    href: "/products",
  },

  {
    label: "Features",
    href: "/features",
  },

  {
    label: "Workspace",
    href: "/workspace",
  },

  {
    label: "Reviews",
    href: "/reviews",
  },

  {
    label: "Contact",
    href: "/contact",
  },
];
  return (
    <>
      {/* NAVBAR */}
      <motion.header
        initial={{
          opacity: 0,
          y: -80,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 1,
        }}
        className="
          fixed
          top-6
          left-0
          right-0
          z-50
          flex
          justify-center
          px-4
        "
      >

        <div
          className="
            relative
            w-full
            max-w-6xl
            rounded-[28px]
            border border-white/10
            bg-white/[0.05]
            backdrop-blur-2xl
            shadow-[0_8px_32px_rgba(0,0,0,0.35)]
            overflow-hidden
          "
        >

          {/* GLOW */}
          <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-transparent to-purple-500/10" />

          <div className="relative z-10 flex items-center justify-between h-[82px] px-6 lg:px-8">

            {/* LEFT */}
            <div className="flex items-center gap-14">

              {/* LOGO */}
              <Link href="/">

                <motion.div
                  whileHover={{
                    scale: 1.03,
                  }}
                  className="cursor-pointer"
                >

                  <h1 className="text-3xl font-bold tracking-tight">

                    Tech

                    <span
                      className="
                        text-transparent
                        bg-clip-text
                        bg-gradient-to-r
                        from-blue-400
                        to-purple-400
                      "
                    >
                       store
                    </span>

                  </h1>

                </motion.div>

              </Link>

              {/* DESKTOP NAV */}
              <div className="hidden lg:flex items-center gap-10">

                {navItems.map((item) => (

                  <Link
                    key={item.label}
                    href={item.href}
                    className="
                      text-sm
                      text-gray-300
                      hover:text-white
                      transition
                    "
                  >
                    {item.label}
                  </Link>

                ))}

              </div>

            </div>

            {/* RIGHT */}
            <div className="flex items-center gap-3">

              {/* DESKTOP BUTTONS */}
              <div className="hidden md:flex items-center gap-3">

                {/* SEARCH */}
                <button
                  className="
                    w-11 h-11
                    rounded-full
                    border border-white/10
                    bg-white/[0.05]
                    flex items-center justify-center
                    hover:bg-white/[0.08]
                    transition
                  "
                >
                  <Search size={18} />
                </button>

                {/* CART */}
                <Link
                  href="/cart"
                  className="
                    flex items-center gap-2
                    px-5 py-3
                    rounded-full
                    border border-white/10
                    bg-white/[0.05]
                    hover:bg-white/[0.08]
                    transition
                  "
                >

                  <ShoppingBag size={18} />

                  <span className="text-sm">
                    Cart
                  </span>

                </Link>

              </div>

              {/* CTA */}
              <Link
                href="/products"
                className="
                  hidden sm:block
                  px-6 py-3
                  rounded-full
                  bg-gradient-to-r
                  from-blue-600
                  to-purple-600
                  hover:opacity-90
                  transition
                  text-white
                  font-medium
                "
              >
                Shop Now
              </Link>

              {/* MOBILE MENU BUTTON */}
              <button
                onClick={() =>
                  setMenuOpen(!menuOpen)
                }
                className="
                  lg:hidden
                  w-11 h-11
                  rounded-full
                  border border-white/10
                  bg-white/[0.05]
                  flex items-center justify-center
                "
              >

                {menuOpen ? (
                  <X size={20} />
                ) : (
                  <Menu size={20} />
                )}

              </button>

            </div>
          </div>
        </div>
      </motion.header>

      {/* MOBILE MENU */}
      <AnimatePresence>

        {menuOpen && (

          <motion.div
            initial={{
              opacity: 0,
              y: -20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            exit={{
              opacity: 0,
              y: -20,
            }}
            transition={{
              duration: 0.3,
            }}
            className="
              fixed
              top-28
              left-4
              right-4
              z-40
              lg:hidden
            "
          >

            <div
              className="
                rounded-[32px]
                border border-white/10
                bg-black/40
                backdrop-blur-2xl
                p-6
                shadow-2xl
              "
            >

              {/* LINKS */}
              <div className="flex flex-col gap-5">

                {navItems.map((item) => (

                  <Link
                    key={item.label}
                    href={item.href}
                    onClick={() =>
                      setMenuOpen(false)
                    }
                    className="
                      text-lg
                      text-gray-300
                      hover:text-white
                      transition
                    "
                  >
                    {item.label}
                  </Link>

                ))}

              </div>

              {/* MOBILE BUTTONS */}
              <div className="mt-8 flex flex-col gap-4">

                <button
                  className="
                    w-full
                    flex items-center justify-center gap-2
                    px-6 py-4
                    rounded-2xl
                    border border-white/10
                    bg-white/[0.05]
                  "
                >

                  <ShoppingBag size={18} />

                  Cart

                </button>

                <Link
                  href="/products/ai-desk-pro"
                  onClick={() =>
                    setMenuOpen(false)
                  }
                  className="
                    w-full
                    text-center
                    px-6 py-4
                    rounded-2xl
                    bg-gradient-to-r
                    from-blue-600
                    to-purple-600
                    font-medium
                  "
                >
                  Shop Now
                </Link>

              </div>

            </div>

          </motion.div>

        )}

      </AnimatePresence>
    </>
  );
}