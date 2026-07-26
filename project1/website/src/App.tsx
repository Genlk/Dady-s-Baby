import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Features } from "./components/Features";
import { Scenarios } from "./components/Scenarios";
import { AppSection } from "./components/AppSection";
import { Tech } from "./components/Tech";
import { CTA } from "./components/CTA";
import { Footer } from "./components/Footer";
import "./App.css";

function App() {
  return (
    <div className="page">
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Scenarios />
        <AppSection />
        <Tech />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
