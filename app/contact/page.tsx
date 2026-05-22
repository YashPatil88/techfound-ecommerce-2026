import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";

import {
  Mail,
  Phone,
  MapPin,
  Globe,
  ArrowUpRight,
  Sparkles,
} from "lucide-react";

export default function ContactPage() {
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

        {/* CENTER LIGHT */}
        <div className="absolute top-[35%] left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-cyan-400/10 blur-[140px] rounded-full" />

        {/* GRID */}
        <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      </div>

      {/* NAVBAR */}
      <Navbar />

      {/* HERO */}
      <section className="relative pt-44 pb-24">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="max-w-4xl">

            {/* BADGE */}
            <div className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-white/10 bg-white/[0.05] backdrop-blur-xl">

              <Sparkles
                size={16}
                className="text-blue-400"
              />

              <span className="text-sm text-gray-300">
                Contact TechFound
              </span>

            </div>

            {/* TITLE */}
            <h1 className="mt-10 text-6xl md:text-7xl xl:text-8xl font-bold leading-[0.95]">

              Let’s Build

              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                The Future
              </span>

            </h1>

            {/* DESCRIPTION */}
            <p className="mt-8 text-xl text-gray-400 leading-relaxed max-w-2xl">
              Connect with TechFound Technologies to
              discuss modern digital systems, futuristic
              products, intelligent platforms, and premium
              digital experiences.
            </p>

          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="pb-40">

        <div className="max-w-7xl mx-auto px-6 lg:px-8">

          <div className="grid lg:grid-cols-2 gap-10">

            {/* LEFT SIDE */}
            <div
              className="
                relative
                overflow-hidden
                rounded-[40px]
                border border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-10
              "
            >

              {/* GLOW */}
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5" />

              <div className="relative">

                <h2 className="text-4xl font-bold">
                  Contact Information
                </h2>

                <p className="mt-5 text-gray-400 leading-relaxed">
                  Reach out to our team for partnerships,
                  product inquiries, collaborations, and
                  modern digital solutions.
                </p>

                {/* CONTACT CARDS */}
                <div className="mt-12 space-y-6">

                  {[
                    {
                      icon: Mail,
                      title: "Email",
                      value: "hello@techfound.com",
                    },

                    {
                      icon: Phone,
                      title: "Phone",
                      value: "+91 98765 43210",
                    },

                    {
                      icon: MapPin,
                      title: "Location",
                      value: "Pune, Maharashtra, India",
                    },

                    {
                      icon: Globe,
                      title: "Website",
                      value: "techfound.com",
                    },
                  ].map((item, index) => {

                    const Icon = item.icon;

                    return (

                      <div
                        key={index}
                        className="
                          flex items-center gap-5
                          rounded-[28px]
                          border border-white/10
                          bg-white/[0.04]
                          p-6
                        "
                      >

                        <div
                          className="
                            w-14 h-14
                            rounded-2xl
                            border border-white/10
                            bg-white/[0.05]
                            flex items-center justify-center
                          "
                        >

                          <Icon
                            size={24}
                            className="text-blue-400"
                          />

                        </div>

                        <div>

                          <p className="text-sm text-gray-500">
                            {item.title}
                          </p>

                          <h3 className="mt-1 text-lg font-semibold">
                            {item.value}
                          </h3>

                        </div>

                      </div>

                    );
                  })}

                </div>

              </div>

            </div>

            {/* RIGHT SIDE */}
            <div
              className="
                relative
                overflow-hidden
                rounded-[40px]
                border border-white/10
                bg-white/[0.04]
                backdrop-blur-2xl
                p-10
              "
            >

              {/* GLOW */}
              <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-purple-500/5" />

              <div className="relative">

                <h2 className="text-4xl font-bold">
                  Send Message
                </h2>

                <p className="mt-5 text-gray-400 leading-relaxed">
                  Let’s discuss your futuristic product,
                  digital platform, or modern workspace idea.
                </p>

                {/* FORM */}
                <div className="mt-12 space-y-6">

                  <input
                    type="text"
                    placeholder="Your Name"
                    className="
                      w-full
                      px-6 py-5
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.05]
                      backdrop-blur-xl
                      outline-none
                      focus:border-blue-500
                    "
                  />

                  <input
                    type="email"
                    placeholder="Your Email"
                    className="
                      w-full
                      px-6 py-5
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.05]
                      backdrop-blur-xl
                      outline-none
                      focus:border-blue-500
                    "
                  />

                  <input
                    type="text"
                    placeholder="Subject"
                    className="
                      w-full
                      px-6 py-5
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.05]
                      backdrop-blur-xl
                      outline-none
                      focus:border-blue-500
                    "
                  />

                  <textarea
                    placeholder="Your Message"
                    rows={6}
                    className="
                      w-full
                      px-6 py-5
                      rounded-2xl
                      border border-white/10
                      bg-white/[0.05]
                      backdrop-blur-xl
                      outline-none
                      resize-none
                      focus:border-blue-500
                    "
                  />

                  {/* BUTTON */}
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

                    Send Message

                    <ArrowUpRight size={18} />

                  </button>

                </div>

              </div>

            </div>

          </div>

        </div>

      </section>

      {/* FOOTER */}
      <Footer />

    </main>
  );
}