import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoStrip from "./components/LogoStrip";
import Features from "./components/Features";
import Metrics from "./components/Metrics";
import Pricing from "./components/Pricing";
import Testimonials from "./components/Testimonials";
import CTABanner from "./components/CTABanner";
import Footer from "./components/Footer";

export default function App() {
  return (
    <main className="min-h-screen bg-bg font-body">
      <Navbar />
      <Hero />
      <LogoStrip />
      <Features />
      <Metrics />
      <Pricing />
      <Testimonials />
      <CTABanner />
      <Footer />
    </main>
  );
}