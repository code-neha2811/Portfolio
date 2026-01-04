
import Navbar from './components/Navbar';
import Hero from './components/hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import './style.css';

function App() {
  return (
    <div className="app-wrapper">
      <Navbar />
      <Hero />
      <About />
      <Projects />
      <Contact />
      <footer className="footer">
        <p>© 2026 Neha Raut | Built with React</p>
      </footer>
    </div>
  );
}

export default App;