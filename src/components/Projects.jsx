import React from 'react';
import { FaGithub, FaExternalLinkAlt, FaCode } from 'react-icons/fa';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "Full-featured online shopping platform with user authentication, product catalog, shopping cart, and secure payment integration.",
      tech: ["React", "Node.js", "MongoDB", "Express", "Stripe"],
      github: "https://github.com/gammachubelay/ecommerce",
      live: "https://ecommerce.gammachu.vercel.app",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&h=250&fit=crop"
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, team assignments, and progress tracking.",
      tech: ["Laravel", "MySQL", "Vue.js", "WebSocket"],
      github: "https://github.com/gammachubelay/task-manager",
      live: "https://tasks.gammachu.vercel.app",
      image: "https://images.unsplash.com/photo-1611224923853-80b023f02d71?w=400&h=250&fit=crop"
    },
    {
      id: 3,
      title: "Mobile Expense Tracker",
      description: "Cross-platform mobile app for tracking daily expenses with budget planning and financial reports.",
      tech: ["Flutter", "Firebase", "Provider", "Charts"],
      github: "https://github.com/gammachubelay/expense-tracker",
      live: "#",
      image: "https://images.unsplash.com/photo-1554224155-6726b3ff858f?w=400&h=250&fit=crop"
    },
    {
      id: 4,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media metrics visualization with real-time data and insights.",
      tech: ["Django", "React", "MySQL", "Chart.js"],
      github: "https://github.com/gammachubelay/social-dashboard",
      live: "https://dashboard.gammachu.vercel.app",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=250&fit=crop"
    },
    {
      id: 5,
      title: "Hotel Booking System",
      description: "Complete hotel reservation system with room availability, booking management, and admin dashboard.",
      tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
      github: "https://github.com/gammachubelay/hotel-booking",
      live: "https://hotel.gammachu.vercel.app",
      image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=250&fit=crop"
    },
    {
      id: 6,
      title: "Weather Forecast App",
      description: "Real-time weather application with location-based forecasts and interactive maps.",
      tech: ["React", "OpenWeather API", "Leaflet", "CSS"],
      github: "https://github.com/gammachubelay/weather-app",
      live: "https://weather.gammachu.vercel.app",
      image: "https://images.unsplash.com/photo-1592210454359-9043f067919b?w=400&h=250&fit=crop"
    }
  ];

  return (
    <section id="projects" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>My Projects</h2>
        <p style={styles.subtitle}>Some of my recent work</p>
        
        <div style={styles.filters}>
          <button style={styles.filterBtn}>All</button>
          <button style={styles.filterBtn}>React</button>
          <button style={styles.filterBtn}>Laravel</button>
          <button style={styles.filterBtn}>Flutter</button>
          <button style={styles.filterBtn}>Django</button>
        </div>
        
        <div style={styles.projectsGrid}>
          {projects.map(project => (
            <div key={project.id} style={styles.projectCard}>
              <div style={styles.projectImage}>
                <img src={project.image} alt={project.title} style={styles.image} />
                <div style={styles.imageOverlay}>
                  <div style={styles.projectLinks}>
                    <a 
                      href={project.github} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={styles.projectLink}
                    >
                      <FaGithub />
                    </a>
                    {project.live !== '#' && (
                      <a 
                        href={project.live} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        style={styles.projectLink}
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}
                  </div>
                </div>
              </div>
              
              <div style={styles.projectContent}>
                <h3 style={styles.projectTitle}>{project.title}</h3>
                <p style={styles.projectDescription}>{project.description}</p>
                
                <div style={styles.techTags}>
                  {project.tech.map(tech => (
                    <span key={tech} style={styles.techTag}>
                      <FaCode style={{ marginRight: '5px', fontSize: '12px' }} />
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div style={styles.projectButtons}>
                  <a 
                    href={project.github} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    style={styles.githubBtn}
                  >
                    View Code
                  </a>
                  {project.live !== '#' && (
                    <a 
                      href={project.live} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      style={styles.liveBtn}
                    >
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 0',
    backgroundColor: 'white',
  },
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '0 20px',
  },
  title: {
    fontSize: '2.5rem',
    fontWeight: '800',
    textAlign: 'center',
    marginBottom: '1rem',
    color: '#1e293b',
  },
  subtitle: {
    fontSize: '1.2rem',
    textAlign: 'center',
    color: '#64748b',
    marginBottom: '3rem',
  },
  filters: {
    display: 'flex',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: '1rem',
    marginBottom: '3rem',
  },
  filterBtn: {
    padding: '8px 20px',
    backgroundColor: 'white',
    color: '#64748b',
    border: '2px solid #e2e8f0',
    borderRadius: '50px',
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'all 0.3s',
  },
  projectsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))',
    gap: '2rem',
  },
  projectCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    overflow: 'hidden',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    transition: 'all 0.3s',
    border: '1px solid #e2e8f0',
  },
  projectImage: {
    position: 'relative',
    height: '200px',
    overflow: 'hidden',
  },
  image: {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    transition: 'transform 0.3s',
  },
  imageOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(37, 99, 235, 0.9)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    opacity: 0,
    transition: 'opacity 0.3s',
  },
  projectLinks: {
    display: 'flex',
    gap: '1.5rem',
  },
  projectLink: {
    color: 'white',
    fontSize: '1.5rem',
    backgroundColor: 'rgba(255,255,255,0.2)',
    width: '50px',
    height: '50px',
    borderRadius: '50%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'all 0.3s',
    textDecoration: 'none',
  },
  projectContent: {
    padding: '1.5rem',
  },
  projectTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
    marginBottom: '0.8rem',
    color: '#1e293b',
  },
  projectDescription: {
    color: '#64748b',
    fontSize: '0.95rem',
    lineHeight: '1.6',
    marginBottom: '1.2rem',
  },
  techTags: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '0.5rem',
    marginBottom: '1.5rem',
  },
  techTag: {
    backgroundColor: '#f1f5f9',
    color: '#475569',
    padding: '4px 10px',
    borderRadius: '4px',
    fontSize: '0.8rem',
    fontWeight: '500',
    display: 'flex',
    alignItems: 'center',
  },
  projectButtons: {
    display: 'flex',
    gap: '1rem',
  },
  githubBtn: {
    flex: 1,
    padding: '10px',
    backgroundColor: 'transparent',
    color: '#2563eb',
    border: '2px solid #2563eb',
    borderRadius: '6px',
    textAlign: 'center',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'all 0.3s',
  },
  liveBtn: {
    flex: 1,
    padding: '10px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '6px',
    textAlign: 'center',
    textDecoration: 'none',
    fontSize: '0.9rem',
    fontWeight: '500',
    transition: 'all 0.3s',
  },
};

// Add hover effects
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  .project-card:hover {
    transform: translateY(-10px);
    box-shadow: 0 20px 40px rgba(0,0,0,0.15);
  }
`, 0);
styleSheet.insertRule(`
  .project-card:hover .project-image img {
    transform: scale(1.1);
  }
`, 0);
styleSheet.insertRule(`
  .project-card:hover .image-overlay {
    opacity: 1;
  }
`, 0);
styleSheet.insertRule(`
  .project-link:hover {
    background-color: rgba(255,255,255,0.3);
    transform: scale(1.1);
  }
`, 0);
styleSheet.insertRule(`
  .filter-btn:hover, .filter-btn.active {
    background-color: #2563eb;
    color: white;
    border-color: #2563eb;
  }
`, 0);
styleSheet.insertRule(`
  .github-btn:hover {
    background-color: #2563eb;
    color: white;
  }
`, 0);
styleSheet.insertRule(`
  .live-btn:hover {
    background-color: #1d4ed8;
  }
`, 0);

export default Projects;