"use client";

import { useState } from "react";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import {
  ArrowRight,
  Truck,
  Plus,
  Minus,
  Check,
  Keyboard,
  ShoppingBag,
} from "lucide-react";

export default function QuantumKeyboardPage() {
  const [quantity, setQuantity] = useState(1);
  const [showPopup, setShowPopup] = useState(false);
  const price = 10999;

  const addToCart = () => {
    const existingCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

    const existingProduct = existingCart.find(
      (item: any) => item.title === "Quantum Keyboard"
    );

    if (existingProduct) {
      existingProduct.quantity += quantity;
    } else {
      existingCart.push({
        id: Date.now(),
        title: "Quantum Keyboard",
        category: "Keyboard",
        price: 10999,
        quantity,
        image:
          "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1400&auto=format&fit=crop",
      });
    }

    localStorage.setItem("cart", JSON.stringify(existingCart));
    setShowPopup(true);
  };

  const gallery = [
    "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1200&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?q=80&w=1200&auto=format&fit=crop",
  ];

  const features = [
    "Mechanical Precision Switches",
    "Ultra Fast Response Time",
    "Premium RGB Experience",
    "Creator Optimized Workflow",
  ];

  return (
    <main className="bg-white text-neutral-950 min-h-screen pt-16 lg:pt-[72px]">
      <Navbar />

      <section className="py-12 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid items-start gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <div className="relative aspect-[4/5] overflow-hidden bg-neutral-100 lg:aspect-[5/6]">
                <img
                  src="https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1400&auto=format&fit=crop"
                  alt="Quantum Keyboard"
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-white px-2.5 py-1 text-xs font-semibold tracking-wide text-neutral-950 uppercase">
                  Accessories
                </span>
              </div>

              <div className="mt-4 grid grid-cols-3 gap-3">
                {gallery.map((img) => (
                  <div
                    key={img}
                    className="aspect-[4/3] overflow-hidden bg-neutral-100"
                  >
                    <img
                      src={img}
                      alt=""
                      className="h-full w-full object-cover transition duration-500 hover:scale-105"
                    />
                  </div>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
                TECHSTORE · Keyboard
              </p>
              <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
                Quantum Keyboard
              </h1>
              <p className="mt-5 text-base leading-relaxed text-neutral-600 lg:text-lg">
                Precision engineered keyboard crafted for developers, creators,
                gamers, and premium productivity setups.
              </p>

              <p className="mt-6 text-sm text-neutral-500">
                4.9 rating · 1.8K reviews
              </p>

              <div className="mt-8 border-y border-neutral-200 py-6">
                <p className="font-display text-4xl font-bold text-neutral-950">
                  ₹{price.toLocaleString("en-IN")}
                </p>
                <p className="mt-2 text-sm text-neutral-500">
                  Premium typing experience
                </p>
              </div>

              <div className="mt-8">
                <p className="mb-3 text-sm font-medium text-neutral-600">
                  Quantity
                </p>
                <div className="flex w-fit items-center gap-5 border border-neutral-200 px-5 py-3">
                  <button
                    type="button"
                    onClick={() => quantity > 1 && setQuantity(quantity - 1)}
                    aria-label="Decrease quantity"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="min-w-6 text-center font-semibold">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}
                    aria-label="Increase quantity"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={addToCart}
                  className="inline-flex items-center gap-2 bg-neutral-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                >
                  Add to cart
                  <ArrowRight size={16} />
                </button>
                <button
                  type="button"
                  className="border border-neutral-200 px-7 py-3.5 text-sm font-semibold text-neutral-950 transition hover:border-neutral-950"
                >
                  Buy now
                </button>
              </div>

              <ul className="mt-10 space-y-3">
                {features.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 text-sm text-neutral-700"
                  >
                    <Check size={16} className="shrink-0 text-neutral-950" />
                    {item}
                  </li>
                ))}
              </ul>

              <div className="mt-10 grid gap-4 sm:grid-cols-2">
                <div className="border border-neutral-200 p-5">
                  <Truck size={22} className="text-neutral-950" />
                  <h3 className="font-display mt-4 text-base font-semibold text-neutral-950">
                    Fast delivery
                  </h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    Premium worldwide shipping.
                  </p>
                </div>
                <div className="border border-neutral-200 p-5">
                  <Keyboard size={22} className="text-neutral-950" />
                  <h3 className="font-display mt-4 text-base font-semibold text-neutral-950">
                    Mechanical feel
                  </h3>
                  <p className="mt-2 text-sm text-neutral-500">
                    Ultra responsive typing experience.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-6">
          <div className="w-full max-w-md border border-neutral-200 bg-white p-8 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center border border-neutral-200 bg-neutral-50">
              <ShoppingBag size={24} className="text-neutral-950" />
            </div>
            <h2 className="font-display mt-6 text-3xl font-bold tracking-tight text-neutral-950">
              Added to cart
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Quantum Keyboard has been added to your cart.
            </p>
            <button
              type="button"
              onClick={() => setShowPopup(false)}
              className="mt-8 bg-neutral-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Continue shopping
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
