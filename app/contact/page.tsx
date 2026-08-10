import Navbar from "@/components/navbar/Navbar";
import Footer from "@/components/footer/Footer";
import { Mail, Phone, MapPin, Globe, ArrowRight } from "lucide-react";

const contactInfo = [
  {
    icon: Mail,
    title: "Email",
    value: "hello@techstore.com",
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
    value: "techstore.com",
  },
];

export default function ContactPage() {
  return (
    <main className="bg-white text-neutral-950 min-h-screen pt-16 lg:pt-[72px]">
      <Navbar />

      <section className="border-b border-neutral-200 bg-neutral-50 py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <p className="text-sm font-medium tracking-wide text-neutral-500 uppercase">
            Contact
          </p>
          <h1 className="font-display mt-3 text-4xl font-bold tracking-tight text-neutral-950 sm:text-5xl lg:text-6xl">
            Talk to TECHSTORE
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-neutral-600 lg:text-lg">
            Questions about products, bulk orders, or partnerships — we reply within one business day.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-16">
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950">
                Contact information
              </h2>
              <p className="mt-4 text-base leading-relaxed text-neutral-600">
                Reach our team for product inquiries, collaborations, and support.
              </p>

              <div className="mt-10 space-y-0 divide-y divide-neutral-200 border-y border-neutral-200">
                {contactInfo.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className="flex items-center gap-4 py-5"
                    >
                      <div className="flex h-11 w-11 items-center justify-center border border-neutral-200 bg-neutral-50">
                        <Icon size={20} className="text-neutral-950" />
                      </div>
                      <div>
                        <p className="text-sm text-neutral-500">{item.title}</p>
                        <p className="mt-0.5 font-medium text-neutral-950">
                          {item.value}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border border-neutral-200 bg-neutral-50 p-6 lg:p-8">
              <h2 className="font-display text-2xl font-bold tracking-tight text-neutral-950">
                Send a message
              </h2>
              <p className="mt-3 text-base text-neutral-600">
                Tell us what you need — products, setups, or support.
              </p>

              <form className="mt-8 space-y-4">
                <input
                  type="text"
                  placeholder="Your name"
                  className="w-full border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-neutral-950"
                />
                <input
                  type="email"
                  placeholder="Your email"
                  className="w-full border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-neutral-950"
                />
                <input
                  type="text"
                  placeholder="Subject"
                  className="w-full border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-neutral-950"
                />
                <textarea
                  placeholder="Your message"
                  rows={6}
                  className="w-full resize-none border border-neutral-200 bg-white px-4 py-3.5 text-sm text-neutral-950 outline-none transition placeholder:text-neutral-400 focus:border-neutral-950"
                />
                <button
                  type="button"
                  className="inline-flex items-center gap-2 bg-neutral-950 px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-neutral-800"
                >
                  Send message
                  <ArrowRight size={16} />
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
