import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Services } from "./components/Services";
import { About } from "./components/About";
import { MarqueeSection } from "./components/MarqueeSection";
import { Programs } from "./components/Programs";
import { Testimonials } from "./components/Testimonials";
import { Contact, Footer } from "./components/Contact";
import { FloatingWhatsApp } from "./components/FloatingWhatsApp";

function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden bg-mazza-dark">
      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <About />
        <MarqueeSection />
        <Programs />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}

export default App;
