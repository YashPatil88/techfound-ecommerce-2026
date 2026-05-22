import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Products from "@/components/products/Products";
import Trust from "@/components/trust/Trust";
import Testimonials from "@/components/testimonials/Testimonials";
import CTA from "@/components/cta/CTA";
import Footer from "@/components/footer/Footer";

export default function Home() {
  return (
    <main
      className="
        bg-[#050816]
        text-white
        overflow-hidden
        relative
      "
    >

      {/* GLOBAL BACKGROUND */}
      <div className="fixed inset-0 -z-10">

        <div className="absolute top-0 left-0 w-[600px] h-[600px] bg-blue-500/10 blur-[180px] rounded-full" />

        <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-purple-500/10 blur-[180px] rounded-full" />

        <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:80px_80px]" />

      </div>

      <Navbar />
      

      <Hero />

      <Trust />

      <Products />

      <Testimonials />

      <CTA />

      <Footer />

    </main>
  );
}