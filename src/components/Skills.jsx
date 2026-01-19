import React from 'react';
import { FaReact, FaNodeJs, FaLaravel, FaPhp, FaDatabase, FaMobile } from 'react-icons/fa';

const Skills = () => {
  const skillsData = [
    { 
      category: 'Frontend', 
      icon: <FaReact />, 
      color: '#61DAFB',
      skills: [
        { name: 'React', level: 90 },
        { name: 'Node.js', level: 85 },
        { name: 'JavaScript', level: 90 },
        { name: 'HTML/CSS', level: 95 }
      ]
    },
    { 
      category: 'Backend', 
      icon: <FaLaravel />, 
      color: '#FF2D20',
      skills: [
        { name: 'Laravel', level: 80 },
        { name: 'PHP', level: 85 },
        { name: 'Django', level: 75 },
        { name: 'Node.js', level: 85 }
      ]
    },
    { 
      category: 'Database', 
      icon: <FaDatabase />, 
      color: '#4479A1',
      skills: [
        { name: 'MySQL', level: 85 },
        { name: 'MongoDB', level: 80 },
        { name: 'PostgreSQL', level: 70 }
      ]
    },
   { 
  category: 'Mobile', 
  icon: <FaMobile />, 
  color: '#02569B',
  skills: [
    { name: 'Flutter', level: 85 },
    { name: 'Android Studio', level: 75 },
    { name: 'React Native', level: 70 },
    { name: 'Swift', level: 60 },
    { name: 'Unity', level: 65 }
  ]
}
  ];

  return (
    <section id="skills" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Technical Skills</h2>
        <p style={styles.subtitle}>Technologies I work with</p>
        
        <div style={styles.skillsGrid}>
          {skillsData.map((category, index) => (
            <div key={index} style={styles.categoryCard}>
              <div style={{ ...styles.categoryHeader, color: category.color }}>
                <div style={styles.categoryIcon}>{category.icon}</div>
                <h3 style={styles.categoryTitle}>{category.category}</h3>
              </div>
              
              <div style={styles.skillsList}>
                {category.skills.map((skill, idx) => (
                  <div key={idx} style={styles.skillItem}>
                    <div style={styles.skillInfo}>
                      <span style={styles.skillName}>{skill.name}</span>
                      <span style={styles.skillPercent}>{skill.level}%</span>
                    </div>
                    <div style={styles.progressBar}>
                      <div 
                        style={{ 
                          ...styles.progressFill, 
                          width: `${skill.level}%`,
                          backgroundColor: category.color
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div style={styles.techTags}>
          <h3 style={styles.techTitle}>Technologies I Use</h3>
          <div style={styles.tagsContainer}>
            {['React', 'Node.js', 'JavaScript', 'HTML5', 'CSS3', 'Laravel', 'PHP', 
              'Django', 'Python', 'MySQL', 'MongoDB', 'Flutter', 'Dart', 'Git', 
              'Docker', 'AWS', 'REST API', 'GraphQL'].map((tech, idx) => (
              <span key={idx} style={styles.techTag}>{tech}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

const styles = {
  section: {
    padding: '80px 0',
    backgroundColor: '#f8fafc',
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
  skillsGrid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
    gap: '2rem',
    marginBottom: '4rem',
  },
  categoryCard: {
    backgroundColor: 'white',
    borderRadius: '12px',
    padding: '2rem',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    transition: 'transform 0.3s',
  },
  categoryHeader: {
    display: 'flex',
    alignItems: 'center',
    gap: '1rem',
    marginBottom: '1.5rem',
  },
  categoryIcon: {
    fontSize: '2rem',
  },
  categoryTitle: {
    fontSize: '1.5rem',
    fontWeight: '600',
  },
  skillsList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.2rem',
  },
  skillItem: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  skillInfo: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  skillName: {
    fontWeight: '500',
    color: '#334155',
  },
  skillPercent: {
    fontWeight: '600',
    color: '#2563eb',
  },
  progressBar: {
    height: '8px',
    backgroundColor: '#e2e8f0',
    borderRadius: '4px',
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: '4px',
    transition: 'width 1s ease',
  },
  techTags: {
    textAlign: 'center',
  },
  techTitle: {
    fontSize: '1.8rem',
    marginBottom: '1.5rem',
    color: '#1e293b',
  },
  tagsContainer: {
    display: 'flex',
    flexWrap: 'wrap',
    justifyContent: 'center',
    gap: '0.8rem',
  },
  techTag: {
    backgroundColor: 'white',
    color: '#2563eb',
    padding: '0.5rem 1.2rem',
    borderRadius: '50px',
    fontSize: '0.9rem',
    fontWeight: '500',
    border: '1px solid #e2e8f0',
    transition: 'all 0.3s',
  },
};

// Add hover effect
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  .category-card:hover {
    transform: translateY(-5px);
  }
`, 0);
styleSheet.insertRule(`
  .tech-tag:hover {
    background-color: #2563eb;
    color: white;
    transform: translateY(-2px);
    box-shadow: 0 4px 12px rgba(37, 99, 235, 0.2);
  }
`, 0);

export default Skills;