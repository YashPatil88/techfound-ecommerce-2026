import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import {
  Sparkles,
  ShieldCheck,
  Cpu,
  Globe,
  Zap,
  Layers3,
  ArrowUpRight,
} from "lucide-react";

const features = [
  {
    icon: Cpu,
    title: "AI Powered Systems",
    description:
      "Intelligent automation and smart productivity systems built for modern creators.",
  },

  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description:
      "Advanced privacy infrastructure and secure cloud architecture for future-ready businesses.",
  },

  {
    icon: Globe,
    title: "Global Connectivity",
    description:
      "Seamless synchronization across devices, teams, and digital ecosystems.",
  },

  {
    icon: Zap,
    title: "Ultra Fast Experience",
    description:
      "Performance optimized interfaces delivering smooth and immersive workflows.",
  },

  {
    icon: Layers3,
    title: "Modern Design System",
    description:
      "Premium glassmorphism interfaces crafted with cinematic user experiences.",
  },

  {
    icon: Sparkles,
    title: "Future Ready Products",
    description:
      "Scalable intelligent systems engineered for the next generation digital era.",
  },
];

export default function FeaturesPage() {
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
                Advanced Product Ecosystem
              </span>

            </div>

            {/* TITLE */}
            <h1 className="mt-10 text-6xl md:text-7xl xl:text-8xl font-bold leading-[0.95]">

              Powerful

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                Features
              </span>

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-2xl">
              Discover intelligent systems, premium
              experiences, futuristic workflows, and
              modern digital infrastructure engineered
              for creators and businesses.
            </p>

          </div>

        </div>

      </section>

      {/* FEATURES GRID */}
      <section className="pb-40 relative">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {features.map((feature, index) => {

              const Icon = feature.icon;

              return (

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

                  {/* ICON */}
                  <div
                    className="
                      relative
                      w-16 h-16
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.05]
                      flex items-center justify-center
                    "
                  >

                    <Icon
                      size={28}
                      className="text-blue-400"
                    />

                  </div>

                  {/* CONTENT */}
                  <div className="relative mt-10">

                    <h2 className="text-3xl font-bold leading-tight">
                      {feature.title}
                    </h2>

                    <p className="mt-5 text-gray-400 leading-relaxed">
                      {feature.description}
                    </p>

                  </div>

                  {/* FOOTER */}
                  <div className="relative mt-10 flex items-center justify-between">

                    <p className="text-sm text-gray-500">
                      TechFound Technology
                    </p>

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

                </div>

              );
            })}

          </div>

        </div>

      </section>

      {/* CTA SECTION */}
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
              text-center
            "
          >

            {/* GLOW */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 to-purple-500/10" />

            <div className="relative">

              <h2 className="text-5xl md:text-6xl font-bold leading-tight">

                Build The Future

                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  With TechFound
                </span>

              </h2>

              <p className="mt-8 text-xl text-gray-400 max-w-2xl mx-auto leading-relaxed">
                Experience next-generation digital
                products crafted for creators,
                businesses, and modern ecosystems.
              </p>

              <button
                className="
                  mt-10
                  px-8 py-4
                  rounded-full
                  bg-blue-600
                  hover:bg-blue-500
                  transition
                  text-white
                  font-semibold
                "
              >
                Explore Products
              </button>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}