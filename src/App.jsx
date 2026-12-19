import Navbar from './components/Navbar/Navbar';
import Footer from './components/Footer/Footer';
import Hero from './sections/Hero/Hero';
import About from './sections/About/About';
import Skills from './sections/Skills/Skills';
import Experience from './sections/Experience/Experience';
import Projects from './sections/Projects/Projects';
import Education from './sections/Education/Education';
import Contact from './sections/Contact/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        {/*
          Each section component owns its own <section> element with the
          correct id and aria-labelledby (pointing to its SectionTitle h2).
          Hero uses aria-labelledby pointing to its h1 instead of SectionTitle.
          Smooth scroll is handled globally via `scroll-behavior: smooth`
          on the html element in src/styles/global.css.
        */}
        <Hero />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
