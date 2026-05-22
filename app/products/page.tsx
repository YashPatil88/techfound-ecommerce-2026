import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import Link from "next/link";

import {
  ArrowUpRight,
  Star,
  Sparkles,
} from "lucide-react";

const products = [
  {
    id: "ai-desk-pro",
    title: "AI Desk Pro",
    subtitle: "Intelligent workspace ecosystem",
    price: "$299",
    category: "Workspace",
    image:
      "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: "smart-light-x",
    title: "Smart Light X",
    subtitle: "Adaptive ambient lighting",
    price: "$149",
    category: "Lighting",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: "wireless-hub",
    title: "Wireless Hub",
    subtitle: "Future-ready connectivity",
    price: "$199",
    category: "Connectivity",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: "vision-monitor",
    title: "Vision Monitor",
    subtitle: "Ultra immersive productivity display",
    price: "$499",
    category: "Display",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: "quantum-keyboard",
    title: "Quantum Keyboard",
    subtitle: "Precision engineered typing experience",
    price: "$129",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
  },

  {
    id: "nova-headphones",
    title: "Nova Headphones",
    subtitle: "Immersive futuristic audio system",
    price: "$249",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-[#050816] text-white overflow-hidden relative min-h-screen">

      {/* BACKGROUND */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/10 blur-[160px] rounded-full" />

      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-purple-500/10 blur-[160px] rounded-full" />

      {/* GRID */}
      <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10"></div>

      {/* GLOBAL BACKGROUND */}
        <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050816]">

          {/* MAIN GRADIENT */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_35%)]" />

          {/* BLUE GLOW */}
          <div
            className="
              absolute
              top-[-10%]
              left-[-10%]
              w-[700px]
              h-[700px]
              bg-blue-500/20
              blur-[180px]
              rounded-full
              animate-pulse
            "
          />

          {/* PURPLE GLOW */}
          <div
            className="
              absolute
              bottom-[-10%]
              right-[-10%]
              w-[700px]
              h-[700px]
              bg-purple-500/20
              blur-[180px]
              rounded-full
              animate-pulse
            "
          />

          {/* CENTER LIGHT */}
          <div
            className="
              absolute
              top-[30%]
              left-1/2
              -translate-x-1/2
              w-[500px]
              h-[500px]
              bg-cyan-400/10
              blur-[140px]
              rounded-full
            "
          />

          {/* GRID */}
          <div
            className="
              absolute
              inset-0
              opacity-[0.04]
              bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
              bg-[size:80px_80px]
            "
          />

          {/* DARK OVERLAY */}
          <div className="absolute inset-0 bg-black/20" />

        </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative pt-44 pb-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="max-w-4xl">

            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

              <Sparkles
                size={16}
                className="text-blue-400"
              />

              <span className="text-sm text-gray-300">
                Premium Product Collection
              </span>

            </div>

            {/* TITLE */}
            <h1 className="mt-10 text-6xl md:text-7xl xl:text-8xl font-bold leading-[0.95]">

              Future Ready

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Digital Products
              </span>

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-2xl">
              Explore futuristic creator systems,
              intelligent workspace tools, premium
              accessories, and modern digital experiences.
            </p>

          </div>

        </div>

      </section>

      {/* PRODUCTS SECTION */}
      <section className="pb-40 relative">

        {/* SECTION GLOW */}
        <div className="absolute left-0 top-0 w-[500px] h-[500px] bg-blue-500/10 blur-[160px] rounded-full" />

        <div className="absolute right-0 bottom-0 w-[500px] h-[500px] bg-purple-500/10 blur-[160px] rounded-full" />

        <div className="max-w-7xl mx-auto px-6 lg:px-8 relative z-10">

          {/* FILTERS */}
          <div className="flex flex-wrap items-center justify-between gap-6 mb-20">

            <div className="flex flex-wrap items-center gap-4">

              {[
                "All Products",
                "Workspace",
                "Accessories",
                "Audio",
                "Lighting",
              ].map((item, index) => (

                <button
                  key={index}
                  className={`
                    px-5 py-3
                    rounded-full
                    border
                    transition
                    backdrop-blur-xl
                    ${
                      index === 0
                        ? "bg-blue-600 border-blue-500 text-white"
                        : "border-white/10 bg-white/[0.04] text-gray-300 hover:bg-white/[0.08]"
                    }
                  `}
                >
                  {item}
                </button>

              ))}

            </div>

            <p className="text-gray-500">
              Showing {products.length} Products
            </p>

          </div>

          {/* PRODUCTS GRID */}
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {products.map((product) => (

              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group block"
              >

                <div
                  className="
                    relative
                    overflow-hidden
                    rounded-[38px]
                    border border-white/10
                    bg-white/[0.04]
                    backdrop-blur-2xl
                    transition-all
                    duration-500
                    hover:-translate-y-3
                    hover:border-blue-500/20
                  "
                >

                  {/* HOVER GLOW */}
                  <div
                    className="
                      absolute inset-0
                      bg-gradient-to-b
                      from-blue-500/5
                      via-transparent
                      to-purple-500/5
                      opacity-0
                      group-hover:opacity-100
                      transition duration-700
                    "
                  />

                  {/* IMAGE */}
                  <div className="relative overflow-hidden">

                    <img
                      src={product.image}
                      alt={product.title}
                      className="
                        h-[460px]
                        w-full
                        object-cover
                        group-hover:scale-110
                        transition duration-700
                      "
                    />

                    {/* OVERLAY */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/10 to-transparent" />

                    {/* CATEGORY */}
                    <div className="absolute top-6 left-6">

                      <div
                        className="
                          px-4 py-2
                          rounded-full
                          border border-white/10
                          bg-black/40
                          backdrop-blur-xl
                          text-sm
                          text-white
                        "
                      >
                        {product.category}
                      </div>

                    </div>

                    {/* ARROW */}
                    <div
                      className="
                        absolute top-6 right-6
                        w-14 h-14
                        rounded-2xl
                        border border-white/10
                        bg-black/40
                        backdrop-blur-xl
                        flex items-center justify-center
                        group-hover:bg-blue-600
                        transition
                      "
                    >

                      <ArrowUpRight size={22} />

                    </div>

                    {/* PRICE */}
                    <div
                      className="
                        absolute bottom-6 right-6
                        px-5 py-3
                        rounded-2xl
                        bg-black/40
                        border border-white/10
                        backdrop-blur-xl
                      "
                    >

                      <h3 className="text-2xl font-bold text-blue-400">
                        {product.price}
                      </h3>

                    </div>

                  </div>

                  {/* CONTENT */}
                  <div className="p-8">

                    {/* RATING */}
                    <div className="flex items-center gap-2">

                      <Star
                        size={18}
                        fill="#facc15"
                        className="text-yellow-400"
                      />

                      <p className="text-sm text-gray-400">
                        4.9 Premium Rating
                      </p>

                    </div>

                    {/* TITLE */}
                    <h2 className="mt-5 text-3xl font-bold leading-tight">
                      {product.title}
                    </h2>

                    {/* SUBTITLE */}
                    <p className="mt-4 text-gray-400 leading-relaxed">
                      {product.subtitle}
                    </p>

                    {/* BOTTOM */}
                    <div className="mt-10 flex items-center justify-between">

                      <div>

                        <p className="text-sm text-gray-500">
                          TechFound Collection
                        </p>

                        <h4 className="mt-2 font-semibold">
                          Future Ready System
                        </h4>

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

              </Link>

            ))}

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}