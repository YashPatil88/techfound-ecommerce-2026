import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Products from "@/components/products/Products";
import Testimonials from "@/components/testimonials/Testimonials";
import CTA from "@/components/cta/CTA";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main className="bg-white text-neutral-950 overflow-x-hidden">
      <Navbar />
      <Hero />
      <Products />
      <Testimonials />
      <CTA />
      <Footer />
    </main>
  );
}
