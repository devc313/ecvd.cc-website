
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import WebProjects from './components/WebProjects';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-background min-h-screen text-white selection:bg-primary/30 selection:text-white">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <WebProjects />
        <Contact />
      </main>
    </div>
  );
}

export default App;
