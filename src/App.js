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
  Home = () => (
    <section id="home">
      <div style={{ display: 'flex', alignItems: 'center', gap: '40px', padding: '40px' }}>
        <div style={{ flex: 1 }}>
          <h1>Gammachu Belay</h1>
          <h2>Full Stack Software Engineer</h2>
          <p>I build exceptional digital experiences that are fast, accessible, visually appealing, and responsive.</p>
          <p>Specializing in React, Node.js, Laravel, Flutter, and modern databases.</p>
          <button style={{ marginRight: '10px', padding: '10px 20px' }}>Get In Touch</button>
          <button style={{ padding: '10px 20px' }}>Download CV</button>
        </div>
        <div style={{ flexShrink: 0 }}>
          {/* Add your photo here */}
          <img 
            src="/gb.jpg"  // Change this to your actual image path
            alt="Gammachu Belay" 
            style={{ 
              width: '200px', 
              height: '200px', 
              borderRadius: '50%', 
              objectFit: 'cover', 
              border: '4px solid #333' 
            }} 
          />
        </div>
      </div>
    </section>
  );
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