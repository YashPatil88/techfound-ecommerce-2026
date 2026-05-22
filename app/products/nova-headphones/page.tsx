"use client";

import { useState } from "react";

import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import {
  ArrowRight,
  ShieldCheck,
  Truck,
  Sparkles,
  Star,
  Plus,
  Minus,
  Check,
  Headphones,
} from "lucide-react";

export default function NovaHeadphonesPage() {

  const [quantity, setQuantity] =
    useState(1);

  const [showPopup, setShowPopup] =
    useState(false);

  const price = 249;

  const addToCart = () => {

    const existingCart =
      JSON.parse(
        localStorage.getItem("cart") || "[]"
      );

    const existingProduct =
  existingCart.find(
    (item: any) =>
      item.title === "Nova Headphones"
  );

    if (existingProduct) {

      existingProduct.quantity += quantity;

    } else {

      existingCart.push({
        id: Date.now(),

        title: "Nova Headphones",

        category: "Audio",

        price: 249,

        quantity,

        image:
          "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1400&auto=format&fit=crop",
      });
    }

    localStorage.setItem(
      "cart",
      JSON.stringify(existingCart)
    );

    setShowPopup(true);
  };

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

      {/* PRODUCT */}
      <section className="pt-44 pb-32">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-16 items-center">

            {/* LEFT */}
            <div>

              <div
                className="
                  relative
                  overflow-hidden
                  rounded-[40px]
                  border border-white/10
                  bg-white/[0.04]
                  backdrop-blur-2xl
                "
              >

                <img
                  src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1400&auto=format&fit=crop"
                  alt="Nova Headphones"
                  className="
                    w-full
                    h-[700px]
                    object-cover
                  "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

                <div
                  className="
                    absolute top-6 left-6
                    px-5 py-3
                    rounded-full
                    border border-white/10
                    bg-black/40
                    backdrop-blur-xl
                    text-sm
                  "
                >
                  Premium Audio
                </div>

              </div>

              {/* GALLERY */}
              <div className="grid grid-cols-3 gap-4 mt-6">

                {[
                  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?q=80&w=1200&auto=format&fit=crop",

                  "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=1200&auto=format&fit=crop",

                  "https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1200&auto=format&fit=crop",
                ].map((img, index) => (

                  <div
                    key={index}
                    className="
                      overflow-hidden
                      rounded-[24px]
                      border border-white/10
                      bg-white/[0.04]
                    "
                  >

                    <img
                      src={img}
                      alt=""
                      className="
                        w-full
                        h-[140px]
                        object-cover
                        hover:scale-110
                        transition duration-700
                      "
                    />

                  </div>

                ))}

              </div>

            </div>

            {/* RIGHT */}
            <div>

              {/* BADGE */}
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

                <Sparkles
                  size={16}
                  className="text-blue-400"
                />

                <span className="text-sm text-gray-300">
                  Immersive Audio Experience
                </span>

              </div>

              {/* TITLE */}
              <h1 className="mt-10 text-6xl md:text-7xl font-bold leading-[0.95]">

                Nova

                <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  Headphones
                </span>

              </h1>

              {/* DESCRIPTION */}
              <p className="mt-8 text-xl text-gray-400 leading-relaxed">
                Futuristic premium wireless headphones
                crafted for immersive sound, creators,
                music lovers, and high-performance
                digital experiences.
              </p>

              {/* STARS */}
              <div className="flex items-center gap-4 mt-8">

                <div className="flex gap-1">

                  {[...Array(5)].map((_, i) => (

                    <Star
                      key={i}
                      size={18}
                      fill="#facc15"
                      className="text-yellow-400"
                    />

                  ))}

                </div>

                <span className="text-gray-400">
                  4.9 Rating • 2.3K Reviews
                </span>

              </div>

              {/* PRICE */}
              <div className="mt-10">

                <h2 className="text-6xl font-bold text-blue-400">
                  ${price}
                </h2>

                <p className="mt-3 text-gray-500">
                  Premium immersive audio system
                </p>

              </div>

              {/* QUANTITY */}
              <div className="mt-10">

                <p className="text-gray-400 mb-4">
                  Quantity
                </p>

                <div
                  className="
                    flex items-center gap-6
                    w-fit
                    rounded-full
                    border border-white/10
                    bg-white/[0.05]
                    px-6 py-4
                  "
                >

                  <button
                    onClick={() =>
                      quantity > 1 &&
                      setQuantity(quantity - 1)
                    }
                  >
                    <Minus size={18} />
                  </button>

                  <span className="font-semibold text-xl">
                    {quantity}
                  </span>

                  <button
                    onClick={() =>
                      setQuantity(quantity + 1)
                    }
                  >
                    <Plus size={18} />
                  </button>

                </div>

              </div>

              {/* BUTTONS */}
              <div className="mt-12 flex flex-wrap gap-5">

                <button
                  onClick={addToCart}
                  className="
                    flex items-center gap-3
                    px-10 py-5
                    rounded-full
                    bg-blue-600
                    hover:bg-blue-500
                    transition
                    text-white
                    font-semibold
                  "
                >

                  Add To Cart

                  <ArrowRight size={20} />

                </button>

                <button
                  className="
                    px-10 py-5
                    rounded-full
                    border border-white/10
                    bg-white/[0.05]
                    hover:bg-white/[0.08]
                    transition
                  "
                >
                  Buy Now
                </button>

              </div>

              {/* FEATURES */}
              <div className="mt-14 space-y-5">

                {[
                  "Spatial 3D Audio Experience",
                  "AI Powered Noise Cancellation",
                  "Ultra Premium Sound Quality",
                  "Long Battery Wireless System",
                ].map((item, index) => (

                  <div
                    key={index}
                    className="flex items-center gap-4"
                  >

                    <div
                      className="
                        w-10 h-10
                        rounded-full
                        bg-blue-500/20
                        flex items-center justify-center
                      "
                    >

                      <Check
                        size={18}
                        className="text-blue-400"
                      />

                    </div>

                    <p className="text-gray-300">
                      {item}
                    </p>

                  </div>

                ))}

              </div>

              {/* CARDS */}
              <div className="mt-14 grid md:grid-cols-2 gap-5">

                <div
                  className="
                    rounded-[28px]
                    border border-white/10
                    bg-white/[0.04]
                    p-6
                  "
                >

                  <Truck
                    size={28}
                    className="text-blue-400"
                  />

                  <h3 className="mt-5 text-xl font-semibold">
                    Fast Delivery
                  </h3>

                  <p className="mt-3 text-gray-500">
                    Premium worldwide shipping.
                  </p>

                </div>

                <div
                  className="
                    rounded-[28px]
                    border border-white/10
                    bg-white/[0.04]
                    p-6
                  "
                >

                  <Headphones
                    size={28}
                    className="text-blue-400"
                  />

                  <h3 className="mt-5 text-xl font-semibold">
                    Spatial Audio
                  </h3>

                  <p className="mt-3 text-gray-500">
                    Immersive cinematic sound quality.
                  </p>

                </div>

              </div>

            </div>

          </div>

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
              Added To Cart
            </h2>

            <p className="mt-5 text-gray-400 leading-relaxed">
              Nova Headphones has been successfully
              added to your futuristic shopping cart.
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
              Continue Shopping
            </button>

          </div>

        </div>

      )}

      {/* FOOTER */}
      <Footer />

    </main>
  );
}