"use client";

import {
  useState,
  useEffect,
} from "react";

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import {
  ShoppingBag,
  Trash2,
  Plus,
  Minus,
  ArrowRight,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";

const initialCart: any[] = [];

export default function CartPage() {

const [cartItems, setCartItems] =
  useState<any[]>([]);

    useEffect(() => {

  const storedCart =
    JSON.parse(
      localStorage.getItem("cart") || "[]"
    );

  setCartItems(storedCart);

}, []);

  const [showPopup, setShowPopup] =
    useState(false);

  // INCREASE QUANTITY
  const increaseQuantity = (id: number) => {

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      )
    );
  };

  // DECREASE QUANTITY
  const decreaseQuantity = (id: number) => {

    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id && item.quantity > 1
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
    );
  };

  // DELETE ITEM
 const deleteItem = (id: number) => {

  const updatedCart =
    cartItems.filter(
      (item) => item.id !== id
    );

  setCartItems(updatedCart);

  localStorage.setItem(
    "cart",
    JSON.stringify(updatedCart)
  );
};

  // CALCULATIONS
  const subtotal = cartItems.reduce(
    (acc, item) =>
      acc + item.price * item.quantity,
    0
  );

  const shipping =
    cartItems.length > 0 ? 25 : 0;

  const total = subtotal + shipping;

  return (
    <main className="bg-[#050816] text-white overflow-hidden relative min-h-screen isolate">

      {/* BACKGROUND */}
      <div className="fixed inset-0 -z-10 overflow-hidden bg-[#050816]">

        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(37,99,235,0.15),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(168,85,247,0.12),transparent_35%)]" />

        <div className="absolute top-[-10%] left-[-10%] w-[700px] h-[700px] bg-blue-500/20 blur-[180px] rounded-full" />

        <div className="absolute bottom-[-10%] right-[-10%] w-[700px] h-[700px] bg-purple-500/20 blur-[180px] rounded-full" />

        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative pt-44 pb-20">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

            <Sparkles
              size={16}
              className="text-blue-400"
            />

            <span className="text-sm text-gray-300">
              Premium Checkout Experience
            </span>

          </div>

          <h1 className="mt-10 text-6xl md:text-7xl font-bold leading-[0.95]">

            Your

            <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
              Cart
            </span>

          </h1>

          <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-2xl">
            Review your futuristic workspace products
            and continue your premium digital experience.
          </p>

        </div>

      </section>

      {/* CART */}
      <section className="pb-40">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          {cartItems.length === 0 ? (

            <div
              className="
                rounded-[40px]
                border border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-20
                text-center
              "
            >

              <ShoppingBag
                size={60}
                className="mx-auto text-blue-400"
              />

              <h2 className="mt-8 text-4xl font-bold">
                Your Cart Is Empty
              </h2>

              <p className="mt-5 text-gray-400">
                Add futuristic products to continue.
              </p>

            </div>

          ) : (

            <div className="grid lg:grid-cols-3 gap-10">

              {/* LEFT */}
              <div className="lg:col-span-2 space-y-8">

                {cartItems.map((item) => (

                  <div
                    key={item.id}
                    className="
                      relative
                      overflow-hidden
                      rounded-[38px]
                      border border-white/10
                      bg-white/[0.04]
                      backdrop-blur-2xl
                      p-6
                    "
                  >

                    <div className="absolute inset-0 bg-gradient-to-r from-blue-500/5 to-purple-500/5" />

                    <div className="relative flex flex-col md:flex-row gap-6">

                      {/* IMAGE */}
                      <div className="relative overflow-hidden rounded-[28px] w-full md:w-[260px] h-[240px]">

                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />

                      </div>

                      {/* CONTENT */}
                      <div className="flex-1 flex flex-col justify-between">

                        <div>

                          <div className="inline-flex px-4 py-2 rounded-full border border-white/10 bg-white/[0.05] text-sm text-gray-300">
                            {item.category}
                          </div>

                          <h2 className="mt-5 text-4xl font-bold">
                            {item.title}
                          </h2>

                          <p className="mt-4 text-gray-400 leading-relaxed">
                            Premium futuristic digital product
                            engineered for modern creators.
                          </p>

                        </div>

                        {/* BOTTOM */}
                        <div className="mt-8 flex flex-wrap items-center justify-between gap-5">

                          {/* QUANTITY */}
                          <div
                            className="
                              flex items-center gap-4
                              rounded-full
                              border border-white/10
                              bg-white/[0.05]
                              px-5 py-3
                            "
                          >

                            <button
                              onClick={() =>
                                decreaseQuantity(item.id)
                              }
                            >
                              <Minus size={18} />
                            </button>

                            <span className="font-semibold">
                              {item.quantity}
                            </span>

                            <button
                              onClick={() =>
                                increaseQuantity(item.id)
                              }
                            >
                              <Plus size={18} />
                            </button>

                          </div>

                          {/* PRICE */}
                          <div className="flex items-center gap-6">

                            <h3 className="text-3xl font-bold text-blue-400">
                              $
                              {item.price *
                                item.quantity}
                            </h3>

                            <button
                              onClick={() =>
                                deleteItem(item.id)
                              }
                              className="
                                w-12 h-12
                                rounded-2xl
                                border border-white/10
                                bg-white/[0.05]
                                flex items-center justify-center
                                hover:bg-red-500
                                transition
                              "
                            >

                              <Trash2 size={18} />

                            </button>

                          </div>

                        </div>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

              {/* RIGHT */}
              <div>

                <div
                  className="
                    sticky top-32
                    relative
                    overflow-hidden
                    rounded-[38px]
                    border border-white/10
                    bg-white/[0.04]
                    backdrop-blur-2xl
                    p-8
                  "
                >

                  <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5" />

                  <div className="relative">

                    {/* TITLE */}
                    <div className="flex items-center gap-3">

                      <div
                        className="
                          w-14 h-14
                          rounded-2xl
                          border border-white/10
                          bg-white/[0.05]
                          flex items-center justify-center
                        "
                      >

                        <ShoppingBag
                          size={24}
                          className="text-blue-400"
                        />

                      </div>

                      <div>

                        <p className="text-sm text-gray-500">
                          Order Summary
                        </p>

                        <h2 className="text-3xl font-bold">
                          Checkout
                        </h2>

                      </div>

                    </div>

                    {/* SUMMARY */}
                    <div className="mt-10 space-y-6">

                      <div className="flex items-center justify-between">

                        <p className="text-gray-400">
                          Subtotal
                        </p>

                        <p className="font-semibold">
                          ${subtotal}
                        </p>

                      </div>

                      <div className="flex items-center justify-between">

                        <p className="text-gray-400">
                          Shipping
                        </p>

                        <p className="font-semibold">
                          ${shipping}
                        </p>

                      </div>

                      <div className="border-t border-white/10 pt-6 flex items-center justify-between">

                        <h3 className="text-xl font-semibold">
                          Total
                        </h3>

                        <h3 className="text-3xl font-bold text-blue-400">
                          ${total}
                        </h3>

                      </div>

                    </div>

                    {/* SECURITY */}
                    <div
                      className="
                        mt-8
                        rounded-[28px]
                        border border-white/10
                        bg-white/[0.04]
                        p-5
                        flex items-center gap-4
                      "
                    >

                      <div
                        className="
                          w-12 h-12
                          rounded-2xl
                          bg-blue-500/20
                          flex items-center justify-center
                        "
                      >

                        <ShieldCheck
                          size={22}
                          className="text-blue-400"
                        />

                      </div>

                      <div>

                        <h4 className="font-semibold">
                          Secure Checkout
                        </h4>

                        <p className="text-sm text-gray-500">
                          Encrypted premium payment system
                        </p>

                      </div>

                    </div>

                    {/* CHECKOUT BUTTON */}
                    <button
                      onClick={() =>
                        setShowPopup(true)
                      }
                      className="
                        mt-10
                        w-full
                        flex items-center justify-center gap-3
                        px-8 py-5
                        rounded-full
                        bg-blue-600
                        hover:bg-blue-500
                        transition
                        text-white
                        font-semibold
                      "
                    >

                      Proceed To Checkout

                      <ArrowRight size={20} />

                    </button>

                  </div>

                </div>

              </div>

            </div>

          )}

        </div>

      </section>

      {/* POPUP */}
      {showPopup && (

        <div
          className="
            fixed inset-0 z-[100]
            bg-black/60
            backdrop-blur-sm
            flex items-center justify-center
            p-6
          "
        >

          <div
            className="
              relative
              w-full
              max-w-md
              rounded-[40px]
              border border-white/10
              bg-[#0B1020]
              p-10
              text-center
            "
          >

            <button
              onClick={() =>
                setShowPopup(false)
              }
              className="
                absolute top-5 right-5
                w-10 h-10
                rounded-full
                bg-white/5
                flex items-center justify-center
              "
            >

              <X size={18} />

            </button>

            <div
              className="
                w-20 h-20
                rounded-full
                bg-blue-500/20
                flex items-center justify-center
                mx-auto
              "
            >

              <Sparkles
                size={34}
                className="text-blue-400"
              />

            </div>

            <h2 className="mt-8 text-4xl font-bold">
              Coming Soon
            </h2>

            <p className="mt-5 text-gray-400 leading-relaxed">
              This checkout feature is currently
              unavailable and will be available shortly.
            </p>

            <button
              onClick={() =>
                setShowPopup(false)
              }
              className="
                mt-8
                px-8 py-4
                rounded-full
                bg-blue-600
                hover:bg-blue-500
                transition
                font-semibold
              "
            >
              Close
            </button>

          </div>

        </div>

      )}

      {/* FOOTER */}
      <Footer />

    </main>
  );
}