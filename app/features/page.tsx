import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import Link from "next/link";
import {
  ShieldCheck,
  Cpu,
  Globe,
  Zap,
  Layers3,
  Package,
  ArrowRight,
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
      "Clean, durable interfaces crafted for clarity and everyday professional use.",
  },
  {
    icon: Package,
    title: "Future Ready Products",
    description:
      "Scalable intelligent systems engineered for the next generation digital era.",
  },
];

export default function FeaturesPage() {
  return (
    <main className="bg-white text-neutral-950 min-h-screen pt-16 lg:pt-[72px]">
      <Navbar />

      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
            Platform
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            Features that matter
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 lg:text-lg">
            Clear specs, reliable shipping, and gear designed for real work — not noise.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-px bg-neutral-200 md:grid-cols-2 xl:grid-cols-3">
            {features.map((feature) => {
              const Icon = feature.icon;
              return (
                <article
                  key={feature.title}
                  className="bg-white p-8 lg:p-10"
                >
                  <div className="flex h-12 w-12 items-center justify-center border border-neutral-200 bg-neutral-50">
                    <Icon size={22} className="text-neutral-950" />
                  </div>
                  <h2 className="font-display mt-8 text-2xl font-bold tracking-tight text-neutral-950">
                    {feature.title}
                  </h2>
                  <p className="mt-4 text-base leading-relaxed text-neutral-600">
                    {feature.description}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 py-20 text-white lg:py-28">
        <div className="mx-auto flex max-w-7xl flex-col gap-10 px-5 lg:flex-row lg:items-end lg:justify-between lg:px-8">
          <div className="max-w-xl">
            <p className="text-sm font-medium tracking-wide text-neutral-400 uppercase">
              Ready when you are
            </p>
            <h2 className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-5xl">
              Shop the TECHSTORE lineup
            </h2>
            <p className="mt-5 text-base leading-relaxed text-neutral-400">
              Browse monitors, desks, audio, and accessories built for teams that ship.
            </p>
          </div>
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-white px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:bg-neutral-200"
          >
            Explore products
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <Footer />
    </main>
  );
}
