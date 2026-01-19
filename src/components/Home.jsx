import React from 'react';
import { FaGithub, FaLinkedin, FaTwitter, FaDownload } from 'react-icons/fa';

const Home = () => {
  const handleDownloadCV = () => {
    const cvContent = `GAMMACHU BELAY
Full Stack Software Engineer

CONTACT:
Email: gammachu.belay@example.com
Phone: +251-XXX-XXXXXX
GitHub: github.com/gammachubelay

SKILLS:
Frontend: React, Node.js, HTML, CSS
Backend: Laravel, PHP, Django, Node.js
Database: MySQL, MongoDB
Mobile: Flutter, Android Studio, React Native

EXPERIENCE:
Software Engineer
- Developed full-stack web applications
- Built RESTful APIs with Node.js and Laravel
- Created responsive frontends with React
- Mobile app development with Flutter

PROJECTS:
- E-Commerce Platform (React, Node.js, MongoDB)
- Task Management App (Laravel, MySQL)
- Mobile Expense Tracker (Flutter)
- Hotel Booking System (PHP, MySQL)
- Weather Forecast App (React, APIs)`;

    const blob = new Blob([cvContent], { type: 'text/plain' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Gammachu_Belay_CV.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <section id="home" style={styles.homeSection}>
      <div className="container" style={styles.container}>
        <div style={styles.content}>
          <div style={styles.textContent}>
            <p style={styles.greeting}>Hello, I'm</p>
            <h1 style={styles.name}>Gammachu Belay</h1>
            <h2 style={styles.title}>Full Stack Software Engineer</h2>
            <p style={styles.description}>
              I build exceptional digital experiences that are fast, accessible, 
              visually appealing, and responsive. Specializing in React, Node.js, 
              Laravel, Flutter, and modern databases.
            </p>
            
            <div style={styles.buttonGroup}>
              <a href="#contact" style={styles.primaryButton}>
                Get In Touch
              </a>
              <button onClick={handleDownloadCV} style={styles.secondaryButton}>
                <FaDownload style={{ marginRight: '8px' }} />
                Download CV
              </button>
            </div>
          </div>
          
          <div style={styles.imageContainer}>
            <div style={styles.imageWrapper}>
              <div style={styles.profileImage}>
                <span style={styles.initials}>GB</span>
              </div>
              <div style={styles.imageBorder}></div>
            </div>
          </div>
        </div>
        
        <div style={styles.socialLinks}>
          <a 
            href="https://github.com/gammachubelay" 
            target="_blank" 
            rel="noopener noreferrer"
            style={styles.socialIcon}
          >
            <FaGithub />
          </a>
          <a 
            href="https://linkedin.com/in/gammachubelay" 
            target="_blank" 
            rel="noopener noreferrer"
            style={styles.socialIcon}
          >
            <FaLinkedin />
          </a>
          <a 
            href="https://twitter.com/gammachubelay" 
            target="_blank" 
            rel="noopener noreferrer"
            style={styles.socialIcon}
          >
            <FaTwitter />
          </a>
        </div>
      </div>
    </section>
  );
};

const styles = {
  homeSection: {
    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    color: 'white',
    paddingTop: '100px',
    minHeight: '100vh',
    display: 'flex',
    alignItems: 'center',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
    width: '100%',
  },
  content: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'center',
    marginBottom: '3rem',
  },
  textContent: {
    maxWidth: '600px',
  },
  greeting: {
    fontSize: '1.2rem',
    color: 'rgba(255,255,255,0.9)',
    marginBottom: '0.5rem',
  },
  name: {
    fontSize: '3.5rem',
    fontWeight: '800',
    lineHeight: '1.1',
    marginBottom: '1rem',
    background: 'linear-gradient(45deg, #fff 30%, #a5b4fc 100%)',
    WebkitBackgroundClip: 'text',
    WebkitTextFillColor: 'transparent',
  },
  title: {
    fontSize: '1.8rem',
    fontWeight: '600',
    marginBottom: '1.5rem',
    color: 'rgba(255,255,255,0.9)',
  },
  description: {
    fontSize: '1.2rem',
    lineHeight: '1.8',
    marginBottom: '2rem',
    color: 'rgba(255,255,255,0.8)',
  },
  buttonGroup: {
    display: 'flex',
    gap: '1rem',
    flexWrap: 'wrap',
  },
  primaryButton: {
    padding: '1rem 2rem',
    background: 'white',
    color: '#667eea',
    borderRadius: '50px',
    textDecoration: 'none',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    transition: 'all 0.3s',
  },
  secondaryButton: {
    padding: '1rem 2rem',
    background: 'transparent',
    color: 'white',
    border: '2px solid white',
    borderRadius: '50px',
    textDecoration: 'none',
    fontWeight: '600',
    display: 'inline-flex',
    alignItems: 'center',
    transition: 'all 0.3s',
    cursor: 'pointer',
    fontFamily: 'inherit',
    fontSize: '16px',
  },
  imageContainer: {
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
  },
  imageWrapper: {
    position: 'relative',
    width: '350px',
    height: '350px',
  },
  profileImage: {
    width: '100%',
    height: '100%',
    borderRadius: '50%',
    background: 'linear-gradient(45deg, #a5b4fc, #818cf8)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    border: '5px solid rgba(255,255,255,0.1)',
  },
  initials: {
    fontSize: '5rem',
    fontWeight: 'bold',
    color: 'white',
  },
  imageBorder: {
    position: 'absolute',
    top: '-10px',
    left: '-10px',
    right: '-10px',
    bottom: '-10px',
    border: '2px dashed rgba(255,255,255,0.3)',
    borderRadius: '50%',
  },
  socialLinks: {
    display: 'flex',
    gap: '1.5rem',
    justifyContent: 'center',
  },
  socialIcon: {
    color: 'white',
    fontSize: '1.5rem',
    transition: 'all 0.3s',
  },
};

// Add hover effects
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  .primary-button:hover {
    background: rgba(255,255,255,0.9);
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  }
`, 0);
styleSheet.insertRule(`
  .secondary-button:hover {
    background: white;
    color: #667eea;
    transform: translateY(-3px);
    box-shadow: 0 10px 20px rgba(0,0,0,0.2);
  }
`, 0);
styleSheet.insertRule(`
  .social-icon:hover {
    color: #a5b4fc;
    transform: translateY(-3px);
  }
`, 0);
styleSheet.insertRule(`
  @media (max-width: 768px) {
    .content {
      grid-template-columns: 1fr;
      text-align: center;
      gap: 2rem;
    }
    .name {
      font-size: 2.5rem;
    }
    .title {
      font-size: 1.4rem;
    }
    .button-group {
      justify-content: center;
    }
    .image-wrapper {
      width: 250px;
      height: 250px;
    }
    .initials {
      font-size: 3rem;
    }
  }
`, 0);

export default Home;