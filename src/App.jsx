import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import About from "./components/sections/About.jsx";
import Contact from "./components/sections/Contact.jsx";
import FAQ from "./components/sections/FAQ.jsx";
import Hero from "./components/sections/Hero.jsx";
import Properties from "./components/sections/Properties.jsx";
import Services from "./components/sections/Services.jsx";
import ScrollToTop from "./components/ScrollToTop.jsx";
import Background from "./components/Background.jsx";

export default function App() {
  return (
    <>
      <Background />
      <Header />
      <main className="relative z-10">
        <Hero />
        <About />
        <Services />
        <Properties />
        <FAQ />
        <Contact />
      </main>
      <Footer />
      <ScrollToTop />
    </>
  );
}
