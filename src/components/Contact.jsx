import React, { useState } from 'react';
import { FaEnvelope, FaPhone, FaMapMarkerAlt, FaPaperPlane, FaGithub, FaLinkedin, FaTwitter } from 'react-icons/fa';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // In a real app, you would send this to a backend or use EmailJS
    console.log('Form submitted:', formData);
    alert('Thank you for your message! I will get back to you soon.');
    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" style={styles.section}>
      <div style={styles.container}>
        <h2 style={styles.title}>Get In Touch</h2>
        <p style={styles.subtitle}>Let's work together</p>
        
        <div style={styles.contactContainer}>
          <div style={styles.contactInfo}>
            <h3 style={styles.infoTitle}>Contact Information</h3>
            <p style={styles.infoText}>
              Feel free to reach out for collaborations or just to say hello!
            </p>
            
            <div style={styles.contactItems}>
              <div style={styles.contactItem}>
                <div style={styles.contactIcon}>
                  <FaEnvelope />
                </div>
                <div style={styles.contactDetails}>
                  <h4 style={styles.contactLabel}>Email</h4>
                  <p style={styles.contactValue}>gemechubelay94@gmail.com</p>
                </div>
              </div>
              
              <div style={styles.contactItem}>
                <div style={styles.contactIcon}>
                  <FaPhone />
                </div>
                <div style={styles.contactDetails}>
                  <h4 style={styles.contactLabel}>Phone</h4>
                  <p style={styles.contactValue}>+251960669326</p>
                </div>
              </div>
              
              <div style={styles.contactItem}>
                <div style={styles.contactIcon}>
                  <FaMapMarkerAlt />
                </div>
                <div style={styles.contactDetails}>
                  <h4 style={styles.contactLabel}>Location</h4>
                  <p style={styles.contactValue}>Ethiopia</p>
                </div>
              </div>
            </div>
            
            <div style={styles.socialSection}>
              <h4 style={styles.socialTitle}>Follow Me</h4>
              <div style={styles.socialLinks}>
                <a 
                  href="https://github.com/gammachubelay" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={styles.socialLink}
                >
                  <FaGithub /> GitHub
                </a>
                <a 
                  href="https://linkedin.com/in/gammachubelay" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={styles.socialLink}
                >
                  <FaLinkedin /> LinkedIn
                </a>
                <a 
                  href="https://twitter.com/gammachubelay" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={styles.socialLink}
                >
                  <FaTwitter /> Twitter
                </a>
              </div>
            </div>
          </div>
          
          <div style={styles.contactForm}>
            <h3 style={styles.formTitle}>Send Me a Message</h3>
            <form onSubmit={handleSubmit} style={styles.form}>
              <div style={styles.formGroup}>
                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={formData.name}
                  onChange={handleChange}
                  style={styles.input}
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <input
                  type="email"
                  name="email"
                  placeholder="Your Email"
                  value={formData.email}
                  onChange={handleChange}
                  style={styles.input}
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <input
                  type="text"
                  name="subject"
                  placeholder="Subject"
                  value={formData.subject}
                  onChange={handleChange}
                  style={styles.input}
                  required
                />
              </div>
              
              <div style={styles.formGroup}>
                <textarea
                  name="message"
                  placeholder="Your Message"
                  value={formData.message}
                  onChange={handleChange}
                  style={styles.textarea}
                  rows="5"
                  required
                ></textarea>
              </div>
              
              <button type="submit" style={styles.submitBtn}>
                <FaPaperPlane style={{ marginRight: '8px' }} />
                Send Message
              </button>
            </form>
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
  contactContainer: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr',
    gap: '4rem',
    alignItems: 'start',
  },
  contactInfo: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  infoTitle: {
    fontSize: '1.8rem',
    marginBottom: '1rem',
    color: '#1e293b',
  },
  infoText: {
    color: '#64748b',
    marginBottom: '2rem',
    lineHeight: '1.6',
  },
  contactItems: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
    marginBottom: '2rem',
  },
  contactItem: {
    display: 'flex',
    alignItems: 'flex-start',
    gap: '1rem',
  },
  contactIcon: {
    color: '#2563eb',
    fontSize: '1.2rem',
    marginTop: '4px',
  },
  contactDetails: {
    flex: 1,
  },
  contactLabel: {
    fontSize: '1rem',
    fontWeight: '600',
    marginBottom: '0.25rem',
    color: '#334155',
  },
  contactValue: {
    color: '#64748b',
    fontSize: '0.95rem',
  },
  socialSection: {
    paddingTop: '1.5rem',
    borderTop: '1px solid #e2e8f0',
  },
  socialTitle: {
    fontSize: '1.2rem',
    marginBottom: '1rem',
    color: '#1e293b',
  },
  socialLinks: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.8rem',
  },
  socialLink: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
    color: '#2563eb',
    textDecoration: 'none',
    fontSize: '0.95rem',
    transition: 'color 0.3s',
  },
  contactForm: {
    backgroundColor: 'white',
    padding: '2rem',
    borderRadius: '12px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
  },
  formTitle: {
    fontSize: '1.8rem',
    marginBottom: '1.5rem',
    color: '#1e293b',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.5rem',
  },
  formGroup: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.5rem',
  },
  input: {
    padding: '12px 16px',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '1rem',
    fontFamily: 'inherit',
    transition: 'border-color 0.3s',
  },
  textarea: {
    padding: '12px 16px',
    border: '1px solid #e2e8f0',
    borderRadius: '8px',
    fontSize: '1rem',
    fontFamily: 'inherit',
    resize: 'vertical',
    minHeight: '120px',
    transition: 'border-color 0.3s',
  },
  submitBtn: {
    padding: '14px 28px',
    backgroundColor: '#2563eb',
    color: 'white',
    border: 'none',
    borderRadius: '8px',
    fontSize: '1rem',
    fontWeight: '600',
    cursor: 'pointer',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    transition: 'background-color 0.3s',
  },
};

// Add hover effects
const styleSheet = document.styleSheets[0];
styleSheet.insertRule(`
  .social-link:hover {
    color: #1d4ed8;
  }
`, 0);
styleSheet.insertRule(`
  input:focus, textarea:focus {
    outline: none;
    border-color: #2563eb;
    box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.1);
  }
`, 0);
styleSheet.insertRule(`
  .submit-btn:hover {
    background-color: #1d4ed8;
  }
`, 0);
styleSheet.insertRule(`
  @media (max-width: 768px) {
    .contact-container {
      grid-template-columns: 1fr;
      gap: 2rem;
    }
  }
`, 0);

export default Contact;