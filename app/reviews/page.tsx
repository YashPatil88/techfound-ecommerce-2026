import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import {
  Star,
  Quote,
  Sparkles,
  ShieldCheck,
  Globe,
  ArrowUpRight,
} from "lucide-react";

const reviews = [
  {
    name: "Alex Morgan",
    role: "Product Designer",
    company: "Vision Studio",
    review:
      "The ecosystem feels incredibly futuristic. Every interaction feels premium and intelligently designed.",
  },

  {
    name: "Sarah Lee",
    role: "Startup Founder",
    company: "Nova Labs",
    review:
      "One of the cleanest digital experiences I’ve used. The design language is next-generation.",
  },

  {
    name: "David Chen",
    role: "Software Engineer",
    company: "Quantum Systems",
    review:
      "The workspace environment completely transformed our productivity and workflow systems.",
  },

  {
    name: "Emily Carter",
    role: "Creative Director",
    company: "PixelVerse",
    review:
      "The attention to detail, animations, and ecosystem design make this feel truly premium.",
  },

  {
    name: "Michael Ross",
    role: "Tech Entrepreneur",
    company: "NextEra",
    review:
      "An impressive modern product ecosystem engineered with future-focused experiences.",
  },

  {
    name: "Sophia Kim",
    role: "UX Strategist",
    company: "Core Interface",
    review:
      "Beautifully aligned interface systems with exceptional performance and visual hierarchy.",
  },
];

export default function ReviewsPage() {
  return (
    <main className="bg-[#050816] text-white overflow-hidden relative min-h-screen isolate">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050816]">

        {/* MAIN GRADIENT */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_35%)]" />

        {/* BLUE GLOW */}
        <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] bg-blue-500/20 blur-[180px] rounded-full" />

        {/* PURPLE GLOW */}
        <div className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-purple-500/20 blur-[180px] rounded-full" />

        {/* CENTER LIGHT */}
        <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-400/10 blur-[140px] rounded-full" />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative pt-44 pb-28">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="max-w-4xl">

            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

              <Sparkles
                size={16}
                className="text-blue-400"
              />

              <span className="text-sm text-gray-300">
                Trusted By Modern Professionals
              </span>

            </div>

            {/* TITLE */}
            <h1 className="mt-10 text-6xl md:text-7xl xl:text-8xl font-bold leading-[0.95]">

              Client

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Reviews
              </span>

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-2xl">
              Discover how creators, startups,
              businesses, and modern professionals
              experience the TechFound ecosystem.
            </p>

          </div>

        </div>

      </section>

      {/* STATS */}
      <section className="pb-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid md:grid-cols-4 gap-6">

            {[
              {
                value: "25K+",
                label: "Active Users",
              },

              {
                value: "4.9★",
                label: "Average Rating",
              },

              {
                value: "120+",
                label: "Countries Served",
              },

              {
                value: "98%",
                label: "Customer Satisfaction",
              },
            ].map((item, index) => (

              <div
                key={index}
                className="
                  rounded-[32px]
                  border border-white/10
                  bg-white/[0.04]
                  backdrop-blur-2xl
                  p-8
                  text-center
                "
              >

                <h2 className="text-5xl font-bold text-blue-400">
                  {item.value}
                </h2>

                <p className="mt-4 text-gray-400">
                  {item.label}
                </p>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* REVIEWS */}
      <section className="pb-40">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {reviews.map((review, index) => (

              <div
                key={index}
                className="
                  group
                  relative
                  overflow-hidden
                  rounded-[38px]
                  border border-white/10
                  bg-white/[0.04]
                  backdrop-blur-2xl
                  p-8
                  transition-all
                  duration-500
                  hover:-translate-y-3
                  hover:border-blue-500/20
                "
              >

                {/* HOVER GLOW */}
                <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition duration-700" />

                {/* QUOTE */}
                <div className="relative w-16 h-16 rounded-2xl border border-white/10 bg-white/[0.05] flex items-center justify-center">

                  <Quote
                    size={28}
                    className="text-blue-400"
                  />

                </div>

                {/* STARS */}
                <div className="relative flex gap-1 mt-8">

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
                <p className="relative mt-8 text-gray-300 leading-relaxed text-lg">
                  "{review.review}"
                </p>

                {/* PROFILE */}
                <div className="relative mt-10 flex items-center justify-between">

                  <div className="flex items-center gap-4">

                    <div className="w-14 h-14 rounded-full bg-gradient-to-r from-blue-500 to-purple-500" />

                    <div>

                      <h3 className="font-semibold text-lg">
                        {review.name}
                      </h3>

                      <p className="text-sm text-gray-500">
                        {review.role}
                      </p>

                    </div>

                  </div>

                  <div
                    className="
                      w-12 h-12
                      rounded-xl
                      border border-white/10
                      bg-white/[0.05]
                      flex items-center justify-center
                      group-hover:bg-blue-600
                      transition
                    "
                  >

                    <ArrowUpRight size={18} />

                  </div>

                </div>

                {/* COMPANY */}
                <div className="relative mt-8 pt-6 border-t border-white/10 flex items-center justify-between">

                  <p className="text-gray-500 text-sm">
                    {review.company}
                  </p>

                  <div className="flex items-center gap-2 text-sm text-gray-400">

                    <ShieldCheck size={16} />

                    Verified Review

                  </div>

                </div>

              </div>

            ))}

          </div>

        </div>

      </section>

      {/* TRUST SECTION */}
      <section className="pb-40">

        <div className="max-w-6xl mx-auto px-6 lg:px-8">

          <div
            className="
              relative
              overflow-hidden
              rounded-[40px]
              border border-white/10
              bg-white/[0.04]
              backdrop-blur-2xl
              p-12 lg:p-20
            "
          >

            {/* GLOW */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10" />

            <div className="relative grid lg:grid-cols-2 gap-14 items-center">

              {/* LEFT */}
              <div>

                <h2 className="text-5xl md:text-6xl font-bold leading-tight">

                  Trusted Across

                  <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                    Global Teams
                  </span>

                </h2>

                <p className="mt-8 text-xl text-gray-400 leading-relaxed">
                  TechFound powers modern creators,
                  businesses, startups, and digital
                  ecosystems across the world.
                </p>

              </div>

              {/* RIGHT */}
              <div className="grid grid-cols-2 gap-6">

                {[
                  "Enterprise Ready",
                  "Modern Infrastructure",
                  "AI Powered Systems",
                  "Future Ready Ecosystem",
                ].map((item, index) => (

                  <div
                    key={index}
                    className="
                      rounded-[28px]
                      border border-white/10
                      bg-white/[0.05]
                      p-6
                    "
                  >

                    <Globe
                      size={24}
                      className="text-blue-400"
                    />

                    <h3 className="mt-5 text-lg font-semibold">
                      {item}
                    </h3>

                  </div>

                ))}

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}