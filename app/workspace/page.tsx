import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import Link from "next/link";
import {
  Monitor,
  Layers3,
  ShieldCheck,
  Globe,
  Cpu,
  Package,
  ArrowRight,
  Check,
} from "lucide-react";

const workspaceFeatures = [
  {
    icon: Monitor,
    title: "Immersive Dashboard",
    description:
      "Minimal workspace interfaces crafted for focus and productivity.",
  },
  {
    icon: Layers3,
    title: "Unified Ecosystem",
    description:
      "Manage products, workflows, systems, and collaboration from one platform.",
  },
  {
    icon: Cpu,
    title: "AI Workspace Engine",
    description:
      "Smart automation systems designed for creators, startups, and digital teams.",
  },
  {
    icon: Globe,
    title: "Cloud Synchronization",
    description:
      "Instant cross-device connectivity with real-time synchronization.",
  },
  {
    icon: ShieldCheck,
    title: "Enterprise Security",
    description:
      "Encrypted infrastructure engineered for scalable digital operations.",
  },
  {
    icon: Package,
    title: "Future Ready Design",
    description:
      "Clean hardware and software that stays out of the way of real work.",
  },
];

export default function WorkspacePage() {
  return (
    <main className="bg-white text-neutral-950 min-h-screen pt-16 lg:pt-[72px]">
      <Navbar />

      <section className="border-b border-neutral-200 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
                Workspace
              </p>
              <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
                Setups that stay out of your way
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 lg:text-lg">
                Desks, docks, displays, and lighting curated so your space works as hard as you do.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 bg-neutral-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                >
                  Explore workspace
                  <ArrowRight size={16} />
                </Link>
                <Link
                  href="/features"
                  className="inline-flex items-center border border-neutral-200 px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:border-neutral-950"
                >
                  View features
                </Link>
              </div>
            </div>

            <div className="border border-neutral-200 bg-neutral-50 p-6 lg:p-8">
              <div className="flex items-center justify-between border-b border-neutral-200 pb-4">
                <div className="flex gap-2">
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
                  <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
                </div>
                <p className="text-sm text-neutral-500">Workspace status</p>
              </div>

              <div className="mt-6 space-y-4">
                <div className="border border-neutral-200 bg-white p-5">
                  <p className="text-sm text-neutral-500">Performance</p>
                  <p className="font-display mt-2 text-4xl font-bold text-neutral-950">
                    98%
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="border border-neutral-200 bg-white p-5">
                    <p className="text-sm text-neutral-500">Active systems</p>
                    <p className="font-display mt-2 text-2xl font-bold text-neutral-950">
                      24+
                    </p>
                  </div>
                  <div className="border border-neutral-200 bg-white p-5">
                    <p className="text-sm text-neutral-500">Cloud sync</p>
                    <p className="font-display mt-2 text-2xl font-bold text-neutral-950">
                      Live
                    </p>
                  </div>
                </div>

                <div className="border border-neutral-200 bg-white p-5">
                  <ul className="space-y-3">
                    {[
                      "AI workspace connected",
                      "Secure infrastructure active",
                      "Real-time collaboration enabled",
                    ].map((item) => (
                      <li key={item} className="flex items-center gap-3 text-sm text-neutral-700">
                        <Check size={16} className="text-neutral-950" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-neutral-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
            Capabilities
          </p>
          <h2 className="font-display mt-2 text-3xl font-bold tracking-tight text-neutral-950 sm:text-4xl">
            Built for focused work
          </h2>

          <div className="mt-12 grid gap-px bg-neutral-200 md:grid-cols-2 xl:grid-cols-3">
            {workspaceFeatures.map((feature) => {
              const Icon = feature.icon;
              return (
                <article key={feature.title} className="bg-neutral-50 p-8">
                  <div className="flex h-12 w-12 items-center justify-center border border-neutral-200 bg-white">
                    <Icon size={22} className="text-neutral-950" />
                  </div>
                  <h3 className="font-display mt-6 text-xl font-bold tracking-tight text-neutral-950">
                    {feature.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-neutral-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
