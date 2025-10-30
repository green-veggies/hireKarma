import Hero from "./components/Hero";
import About from "./components/About";
import Features from "./components/Features";
import HowItWorks from "./components/HowItWorks";
import DashboardPreview from "./components/DashboardPreview";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

export default function Page() {
  return (
    <main>
      <Hero />
      <div className="mx-auto max-w-7xl px-6">
        <About />
        <Features />
        <HowItWorks />
        <DashboardPreview />
        <Testimonials />
        <Pricing />
        <FAQ />
      </div>
      <Footer />
    </main>
  );
}


