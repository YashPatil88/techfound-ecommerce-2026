import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import Link from "next/link";

const products = [
  {
    id: "ai-desk-pro",
    title: "AI Desk Pro",
    subtitle: "Intelligent workspace ecosystem",
    price: "₹24,999",
    category: "Workspace",
    image:
      "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "smart-light-x",
    title: "Smart Light X",
    subtitle: "Adaptive ambient lighting",
    price: "₹12,499",
    category: "Lighting",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "wireless-hub",
    title: "Wireless Hub",
    subtitle: "Future-ready connectivity",
    price: "₹16,499",
    category: "Connectivity",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "vision-monitor",
    title: "Vision Monitor",
    subtitle: "Ultra immersive productivity display",
    price: "₹41,999",
    category: "Display",
    image:
      "https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "quantum-keyboard",
    title: "Quantum Keyboard",
    subtitle: "Precision engineered typing experience",
    price: "₹10,999",
    category: "Accessories",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1400&auto=format&fit=crop",
  },
  {
    id: "nova-headphones",
    title: "Nova Headphones",
    subtitle: "Immersive futuristic audio system",
    price: "₹20,999",
    category: "Audio",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1400&auto=format&fit=crop",
  },
];

export default function ProductsPage() {
  return (
    <main className="bg-white text-neutral-950 min-h-screen pt-16 lg:pt-[72px]">
      <Navbar />

      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
            Store
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            All products
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 lg:text-lg">
            Desks, displays, audio, and accessories — curated gear for builders and teams.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-b border-neutral-200 pb-6">
            <div className="flex flex-wrap gap-2">
              {["All", "Workspace", "Accessories", "Audio", "Lighting"].map(
                (item, index) => (
                  <button
                    key={item}
                    type="button"
                    className={`px-4 py-2 text-sm font-medium transition ${
                      index === 0
                        ? "bg-neutral-950 text-white"
                        : "border border-neutral-200 text-neutral-600 hover:border-neutral-950 hover:text-neutral-950"
                    }`}
                  >
                    {item}
                  </button>
                )
              )}
            </div>
            <p className="text-sm text-neutral-500">
              Showing {products.length} products
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <Link
                key={product.id}
                href={`/products/${product.id}`}
                className="group block"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]"
                  />
                  <span className="absolute top-4 left-4 bg-white px-2.5 py-1 text-xs font-semibold tracking-wide text-neutral-950 uppercase">
                    {product.category}
                  </span>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="font-display text-lg font-semibold tracking-tight text-neutral-950">
                      {product.title}
                    </h2>
                    <p className="mt-1 text-sm text-neutral-500">
                      {product.subtitle}
                    </p>
                  </div>
                  <p className="font-display text-lg font-semibold text-neutral-950">
                    {product.price}
                  </p>
                </div>

                <p className="mt-4 text-sm font-medium text-neutral-950 opacity-0 transition group-hover:opacity-100">
                  View details →
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
