import { Nav } from "./components/Nav";
import { Hero } from "./components/Hero";
import { Stats } from "./components/Stats";
import { Why } from "./components/Why";
import { Features } from "./components/Features";
import { Product } from "./components/Product";
import { Privacy } from "./components/Privacy";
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
        <Why />
        <Features />
        <Product />
        <Privacy />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

export default App;
