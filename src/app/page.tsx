import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Carpentry from "@/components/Carpentry";
import Concerts from "@/components/Concerts";
import Gallery from "@/components/Gallery";
import Testimonials from "@/components/Testimonials";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">
      <Navigation />
      <Hero />
      <About />
      <Carpentry />
      <Concerts />
      <Gallery />
      <Testimonials />
      <Contact />
      <Footer />
    </main>
  );
}
