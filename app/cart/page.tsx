"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  X,
} from "lucide-react";

export default function CartPage() {
  const [cartItems, setCartItems] = useState<any[]>([]);
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    const storedCart = JSON.parse(
      localStorage.getItem("cart") || "[]"
    );
    setCartItems(storedCart);
  }, []);

  const increaseQuantity = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: item.quantity + 1 }
          : item
      )
    );
  };

  const decreaseQuantity = (id: number) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? { ...item, quantity: item.quantity - 1 }
          : item
      )
    );
  };

  const deleteItem = (id: number) => {
    const updatedCart = cartItems.filter((item) => item.id !== id);
    setCartItems(updatedCart);
    localStorage.setItem("cart", JSON.stringify(updatedCart));
  };

  const subtotal = cartItems.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );

  const shipping = cartItems.length > 0 ? 99 : 0;
  const total = subtotal + shipping;

  return (
    <main className="bg-white text-neutral-950 min-h-screen pt-16 lg:pt-[72px]">
      <Navbar />

      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
            Cart
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl">
            Your cart
          </h1>
          <p className="mt-4 max-w-xl text-base text-neutral-600">
            Review your items and continue to checkout when you&apos;re ready.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          {cartItems.length === 0 ? (
            <div className="border border-neutral-200 bg-neutral-50 px-6 py-20 text-center">
              <ShoppingBag
                size={40}
                className="mx-auto text-neutral-950"
              />
              <h2 className="font-display mt-6 text-3xl font-bold tracking-tight text-neutral-950">
                Your cart is empty
              </h2>
              <p className="mt-3 text-neutral-600">
                Browse the store and add products to get started.
              </p>
              <Link
                href="/products"
                className="mt-8 inline-flex items-center gap-2 bg-neutral-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
              >
                Shop products
                <ArrowRight size={16} />
              </Link>
            </div>
          ) : (
            <div className="grid gap-12 lg:grid-cols-3">
              <div className="space-y-6 lg:col-span-2">
                {cartItems.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-col gap-6 border border-neutral-200 p-4 sm:flex-row sm:p-5"
                  >
                    <div className="h-48 w-full shrink-0 overflow-hidden bg-neutral-100 sm:h-40 sm:w-40">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="h-full w-full object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col justify-between">
                      <div>
                        <p className="text-xs font-semibold tracking-wide text-neutral-500 uppercase">
                          {item.category}
                        </p>
                        <h2 className="font-display mt-2 text-2xl font-bold tracking-tight text-neutral-950">
                          {item.title}
                        </h2>
                      </div>

                      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-4 border border-neutral-200 px-4 py-2.5">
                          <button
                            type="button"
                            onClick={() => decreaseQuantity(item.id)}
                            aria-label="Decrease quantity"
                          >
                            <Minus size={16} />
                          </button>
                          <span className="min-w-6 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => increaseQuantity(item.id)}
                            aria-label="Increase quantity"
                          >
                            <Plus size={16} />
                          </button>
                        </div>

                        <div className="flex items-center gap-4">
                          <p className="font-display text-xl font-bold text-neutral-950">
                            ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                          </p>
                          <button
                            type="button"
                            onClick={() => deleteItem(item.id)}
                            className="flex h-10 w-10 items-center justify-center border border-neutral-200 text-neutral-950 transition hover:bg-neutral-100"
                            aria-label="Remove item"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div>
                <div className="sticky top-28 border border-neutral-200 bg-neutral-50 p-6 lg:p-8">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center border border-neutral-200 bg-white">
                      <ShoppingBag size={20} className="text-neutral-950" />
                    </div>
                    <div>
                      <p className="text-sm text-neutral-500">Order summary</p>
                      <h2 className="font-display text-xl font-bold text-neutral-950">
                        Checkout
                      </h2>
                    </div>
                  </div>

                  <div className="mt-8 space-y-4 border-b border-neutral-200 pb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-600">Subtotal</span>
                      <span className="font-semibold text-neutral-950">
                        ₹{subtotal.toLocaleString("en-IN")}
                      </span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-neutral-600">Shipping</span>
                      <span className="font-semibold text-neutral-950">
                        ₹{shipping.toLocaleString("en-IN")}
                      </span>
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between">
                    <span className="font-display text-lg font-semibold text-neutral-950">
                      Total
                    </span>
                    <span className="font-display text-2xl font-bold text-neutral-950">
                      ₹{total.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="mt-6 flex items-start gap-3 border border-neutral-200 bg-white p-4">
                    <ShieldCheck size={18} className="mt-0.5 shrink-0 text-neutral-950" />
                    <div>
                      <p className="text-sm font-semibold text-neutral-950">
                        Secure checkout
                      </p>
                      <p className="mt-1 text-xs text-neutral-500">
                        Encrypted payment processing
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setShowPopup(true)}
                    className="mt-6 flex w-full items-center justify-center gap-2 bg-neutral-950 px-6 py-4 text-sm font-semibold text-white transition hover:bg-neutral-800"
                  >
                    Proceed to checkout
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {showPopup && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 p-6">
          <div className="relative w-full max-w-md border border-neutral-200 bg-white p-8 text-center">
            <button
              type="button"
              onClick={() => setShowPopup(false)}
              className="absolute top-4 right-4 flex h-9 w-9 items-center justify-center border border-neutral-200 text-neutral-950 transition hover:bg-neutral-100"
              aria-label="Close"
            >
              <X size={16} />
            </button>

            <div className="mx-auto flex h-14 w-14 items-center justify-center border border-neutral-200 bg-neutral-50">
              <ShoppingBag size={24} className="text-neutral-950" />
            </div>

            <h2 className="font-display mt-6 text-3xl font-bold tracking-tight text-neutral-950">
              Coming soon
            </h2>
            <p className="mt-4 text-base leading-relaxed text-neutral-600">
              Checkout is not available yet. Your cart is saved locally for when we launch payments.
            </p>
            <button
              type="button"
              onClick={() => setShowPopup(false)}
              className="mt-8 bg-neutral-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <Footer />
    </main>
  );
}
