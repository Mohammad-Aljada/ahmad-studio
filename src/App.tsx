import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import LogoMarquee from "./components/LogoMarquee";
import About from "./components/About";
import Services from "./components/Services";
import Works from "./components/Works";
import Process from "./components/Process";
import Testimonials from "./components/Testimonials";
import CTA from "./components/CTA";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";
import AssistantChat from "./components/AssistantChat";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <LogoMarquee />
        <About />
        <Services />
        <Works />
        <Process />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
      <WhatsAppFloat />
      <AssistantChat />
    </>
  );
}
