import './App.css';

// Import components if they exist
let Navbar, Home, Skills, Projects, Contact, Footer;

try {
  Navbar = require('./components/Navbar').default;
} catch (e) {
  Navbar = () => <nav>Navbar Loading...</nav>;
}

try {
  Home = require('./components/Home').default;
} catch (e) {
  Home = () => <section id="home"><h1>Home Section</h1></section>;
}

try {
  Skills = require('./components/Skills').default;
} catch (e) {
  Skills = () => <section id="skills"><h2>Skills</h2></section>;
}

try {
  Projects = require('./components/Projects').default;
} catch (e) {
  Projects = () => <section id="projects"><h2>Projects</h2></section>;
}

try {
  Contact = require('./components/Contact').default;
} catch (e) {
  Contact = () => <section id="contact"><h2>Contact</h2></section>;
}

try {
  Footer = require('./components/Footer').default;
} catch (e) {
  Footer = () => <footer>Footer</footer>;
}

function App() {
  return (
    <div className="App">
      <Navbar />
      <Home />
      <Skills />
      <Projects />
      <Contact />
      <Footer />
    </div>
  );
}

export default App;