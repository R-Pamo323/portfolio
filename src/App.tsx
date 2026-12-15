import "./App.css";
import { About } from "./components/About";
import { Cabecera } from "./components/Cabecera";
import { Contact } from "./components/Contact";
import { Experience } from "./components/Experience";
import { Footer } from "./components/Footer";
import { HeroImage } from "./components/HeroImage";
import { Proyects } from "./components/Proyects";

function App() {
  return (
    <>
      <Cabecera />
      <main>
        <HeroImage />
        <About />
        <Experience />
        <Proyects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
