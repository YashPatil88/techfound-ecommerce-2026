import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { ShieldCheck } from "lucide-react";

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

const stats = [
  { value: "25K+", label: "Active users" },
  { value: "4.9", label: "Average rating" },
  { value: "120+", label: "Countries served" },
  { value: "98%", label: "Customer satisfaction" },
];

export default function ReviewsPage() {
  return (
    <main className="bg-white text-neutral-950 min-h-screen pt-16 lg:pt-[72px]">
      <Navbar />

      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
            Reviews
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            From people who use the gear
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 lg:text-lg">
            Honest feedback from creators, founders, and teams shopping TECHSTORE.
          </p>
        </div>
      </section>

      <section className="border-b border-neutral-200 py-12">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((item) => (
              <div key={item.label}>
                <p className="font-display text-4xl font-bold tracking-tight text-neutral-950">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-neutral-500">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-px bg-neutral-200 md:grid-cols-2 xl:grid-cols-3">
            {reviews.map((review) => (
              <blockquote
                key={review.name}
                className="flex flex-col bg-white p-8 lg:p-10"
              >
                <p className="text-sm font-medium text-neutral-500">
                  Rating 4.9 / 5
                </p>
                <p className="mt-6 flex-1 text-base leading-relaxed text-neutral-700 lg:text-lg">
                  “{review.review}”
                </p>
                <footer className="mt-8 border-t border-neutral-200 pt-6">
                  <cite className="font-display not-italic text-base font-semibold text-neutral-950">
                    {review.name}
                  </cite>
                  <p className="mt-1 text-sm text-neutral-500">
                    {review.role} · {review.company}
                  </p>
                  <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium tracking-wide text-neutral-500 uppercase">
                    <ShieldCheck size={14} />
                    Verified review
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-neutral-950 py-20 text-white lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:items-center">
            <div>
              <h2 className="font-display text-4xl font-bold tracking-tight sm:text-5xl">
                Trusted by teams worldwide
              </h2>
              <p className="mt-5 text-base leading-relaxed text-neutral-400">
                TECHSTORE ships reliable gear to creators, startups, and businesses who care about specs and support.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                "Enterprise ready",
                "Modern infrastructure",
                "AI powered systems",
                "Two-year warranty",
              ].map((item) => (
                <div
                  key={item}
                  className="border border-white/20 p-5 text-sm font-medium text-white"
                >
                  {item}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
