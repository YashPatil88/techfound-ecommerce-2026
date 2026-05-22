import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import {
  Sparkles,
  Monitor,
  Layers3,
  ShieldCheck,
  Globe,
  Cpu,
  ArrowUpRight,
  Check,
} from "lucide-react";

const workspaceFeatures = [
  {
    icon: Monitor,
    title: "Immersive Dashboard",
    description:
      "Minimal futuristic workspace interfaces crafted for focus and productivity.",
  },

  {
    icon: Layers3,
    title: "Unified Ecosystem",
    description:
      "Manage products, workflows, systems, and collaboration from one intelligent platform.",
  },

  {
    icon: Cpu,
    title: "AI Workspace Engine",
    description:
      "Smart automation systems designed for creators, startups, and modern digital teams.",
  },

  {
    icon: Globe,
    title: "Cloud Synchronization",
    description:
      "Instant cross-device connectivity with real-time intelligent synchronization.",
  },

  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description:
      "Advanced encrypted infrastructure engineered for scalable digital operations.",
  },

  {
    icon: Sparkles,
    title: "Future Ready Design",
    description:
      "Modern glassmorphism ecosystem with cinematic interactions and premium experiences.",
  },
];

export default function WorkspacePage() {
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

        {/* CENTER GLOW */}
        <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-400/10 blur-[140px] rounded-full" />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative pt-44 pb-28">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-20 items-center">

            {/* LEFT */}
            <div>

              {/* BADGE */}
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

                <Sparkles
                  size={16}
                  className="text-blue-400"
                />

                <span className="text-sm text-gray-300">
                  Intelligent Workspace Ecosystem
                </span>

              </div>

              {/* TITLE */}
              <h1 className="mt-10 text-6xl md:text-7xl xl:text-8xl font-bold leading-[0.95]">

                The Future Of

                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  Workspaces
                </span>

              </h1>

              {/* DESCRIPTION */}
              <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-2xl">
                Experience futuristic productivity systems,
                intelligent workflows, premium collaboration,
                and modern digital infrastructure engineered
                for creators and businesses.
              </p>

              {/* BUTTONS */}
              <div className="mt-12 flex flex-wrap items-center gap-5">

                <button
                  className="
                    flex items-center gap-3
                    px-8 py-4
                    rounded-full
                    bg-blue-600
                    hover:bg-blue-500
                    transition
                    text-white
                    font-semibold
                  "
                >

                  Explore Workspace

                  <ArrowUpRight size={18} />

                </button>

                <button
                  className="
                    px-8 py-4
                    rounded-full
                    border border-white/10
                    bg-white/[0.05]
                    backdrop-blur-xl
                    hover:bg-white/[0.08]
                    transition
                  "
                >
                  Live Preview
                </button>

              </div>

            </div>

            {/* RIGHT */}
            <div>

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[40px]
                  border border-white/10
                  bg-white/[0.04]
                  backdrop-blur-2xl
                  p-8
                "
              >

                {/* TOP BAR */}
                <div className="flex items-center justify-between">

                  <div className="flex items-center gap-3">

                    <div className="w-3 h-3 rounded-full bg-red-500" />

                    <div className="w-3 h-3 rounded-full bg-yellow-500" />

                    <div className="w-3 h-3 rounded-full bg-green-500" />

                  </div>

                  <div className="text-sm text-gray-500">
                    Workspace Dashboard
                  </div>

                </div>

                {/* MAIN UI */}
                <div className="mt-10 space-y-6">

                  {/* CARD */}
                  <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">

                    <div className="flex items-center justify-between">

                      <div>

                        <p className="text-gray-500 text-sm">
                          Workspace Performance
                        </p>

                        <h3 className="mt-2 text-4xl font-bold">
                          98%
                        </h3>

                      </div>

                      <div className="w-14 h-14 rounded-2xl bg-blue-500/20 flex items-center justify-center">

                        <Cpu
                          size={24}
                          className="text-blue-400"
                        />

                      </div>

                    </div>

                  </div>

                  {/* GRID */}
                  <div className="grid grid-cols-2 gap-6">

                    <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">

                      <p className="text-gray-500 text-sm">
                        Active Systems
                      </p>

                      <h3 className="mt-3 text-3xl font-bold">
                        24+
                      </h3>

                    </div>

                    <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">

                      <p className="text-gray-500 text-sm">
                        Cloud Sync
                      </p>

                      <h3 className="mt-3 text-3xl font-bold">
                        Real-Time
                      </h3>

                    </div>

                  </div>

                  {/* LIST */}
                  <div className="rounded-[28px] border border-white/10 bg-white/[0.04] p-6">

                    <div className="space-y-4">

                      {[
                        "AI Workspace Connected",
                        "Secure Infrastructure Active",
                        "Real-Time Collaboration Enabled",
                      ].map((item, index) => (

                        <div
                          key={index}
                          className="flex items-center gap-3"
                        >

                          <div className="w-8 h-8 rounded-full bg-blue-500/20 flex items-center justify-center">

                            <Check
                              size={16}
                              className="text-blue-400"
                            />

                          </div>

                          <p className="text-gray-300">
                            {item}
                          </p>

                        </div>

                      ))}

                    </div>

                  </div>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FEATURES */}
      <section className="pb-40">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

            {workspaceFeatures.map((feature, index) => {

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

                  {/* GLOW */}
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 via-transparent to-purple-500/5 opacity-0 group-hover:opacity-100 transition duration-700" />

                  {/* ICON */}
                  <div className="relative w-16 h-16 rounded-2xl border border-white/10 bg-white/[0.05] flex items-center justify-center">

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

                </div>

              );
            })}

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}