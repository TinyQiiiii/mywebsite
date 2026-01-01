import { useState, useEffect } from 'react'
import './App.css'

function App() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <div className="app">
      {/* Animated Background */}
      <div className="animated-bg">
        <div className="bg-circle"></div>
        <div className="bg-circle"></div>
        <div className="bg-circle"></div>
      </div>

      {/* Header */}
      <header className={`header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container">
          <h1 className="logo">Yuqi Jia</h1>
          <nav className="nav">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#experience">Experience</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="hero-content">
            <div className="hero-badge">👋 Welcome</div>
            <h1 className="hero-title">
              <span className="gradient-text">Networking Engineer</span>
              <br />
              & IT Specialist
            </h1>
            <p className="hero-subtitle">
              Transforming complex IT challenges into seamless solutions
            </p>
            <div className="hero-buttons">
              <a href="#contact" className="btn btn-primary">Get In Touch</a>
              <a href="#experience" className="btn btn-secondary">View Work</a>
            </div>
          </div>
          <div className="hero-stats">
            <div className="stat-item">
              <div className="stat-number">2+</div>
              <div className="stat-label">Years Experience</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">50+</div>
              <div className="stat-label">Projects Completed</div>
            </div>
            <div className="stat-item">
              <div className="stat-number">100%</div>
              <div className="stat-label">Client Satisfaction</div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">About Me</span>
            <h2 className="section-title">Passionate About Technology</h2>
          </div>
          <div className="about-grid">
            <div className="about-text">
              <p className="lead">
                Junior Networking Engineer with expertise in Apple OS/iOS, Microsoft and Google Admin, 
                Jamf, and Wi-Fi/networking solutions.
              </p>
              <p>
                I specialize in troubleshooting, device management, and providing exceptional 
                customer-facing IT support across educational and enterprise environments. 
                My passion for technology drives me to solve complex problems and deliver 
                innovative solutions.
              </p>
              <div className="about-highlights">
                <div className="highlight-item">
                  <span className="highlight-icon">🎯</span>
                  <span>Problem Solver</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">💡</span>
                  <span>Innovative Thinker</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-icon">🤝</span>
                  <span>Team Player</span>
                </div>
              </div>
            </div>
            <div className="about-card">
              <div className="card-content">
                <h3>Education</h3>
                <div className="edu-item">
                  <div className="edu-degree">Master of IT</div>
                  <div className="edu-school">University of Waikato</div>
                  <div className="edu-date">2016 - 2025</div>
                </div>
                <div className="edu-item">
                  <div className="edu-degree">Master of Electronic Engineering</div>
                  <div className="edu-school">University of Mongolia</div>
                  <div className="edu-date">2020 - 2024</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Skills</span>
            <h2 className="section-title">What I Do Best</h2>
          </div>
          <div className="skills-grid">
            <div className="skill-card">
              <div className="skill-icon">🌐</div>
              <h3>Networking & Wi-Fi</h3>
              <p>LAN/WAN setup, configuration, troubleshooting</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">📱</div>
              <h3>Device Management</h3>
              <p>Apple OS/iOS, Windows, Google Admin, Jamf</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">💻</div>
              <h3>Programming</h3>
              <p>Python, Bash, PowerShell</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">☁️</div>
              <h3>Cloud Services</h3>
              <p>Microsoft 365, Google Workspace, MDM</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🎓</div>
              <h3>Training & Support</h3>
              <p>Client-facing troubleshooting, guidance</p>
            </div>
            <div className="skill-card">
              <div className="skill-icon">🔧</div>
              <h3>Tools & Software</h3>
              <p>MS Office, remote support, ticketing systems</p>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Experience</span>
            <h2 className="section-title">Professional Journey</h2>
          </div>
          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-date">June 2025 - October 2025</div>
                <h3>Level 2 IT Support Engineer</h3>
                <div className="timeline-location">Wuhan, China</div>
                <ul className="timeline-duties">
                  <li>Supported enterprise and SME clients with networking solutions</li>
                  <li>Configured and maintained Wi-Fi, LAN, and cloud-based services</li>
                  <li>Delivered on-site and remote IT support</li>
                  <li>Implemented device management systems and security protocols</li>
                </ul>
              </div>
            </div>
            <div className="timeline-item">
              <div className="timeline-marker"></div>
              <div className="timeline-content">
                <div className="timeline-date">February 2023 - April 2023</div>
                <h3>IT Support Technician</h3>
                <div className="timeline-location">Wuhan, China</div>
                <ul className="timeline-duties">
                  <li>Provided IT support to multiple schools</li>
                  <li>Managed Apple and Windows devices using Jamf, Google Admin</li>
                  <li>Installed and configured Wi-Fi networks and smart devices</li>
                  <li>Delivered training and guidance to end-users</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Certificates Section */}
      <section className="section section-dark">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Certifications</span>
            <h2 className="section-title">Professional Credentials</h2>
          </div>
          <div className="certificates-grid">
            <div className="certificate-card">
              <div className="cert-badge">🏆</div>
              <h3>AWS Cloud</h3>
              <p>June 2025</p>
            </div>
            <div className="certificate-card">
              <div className="cert-badge">🏆</div>
              <h3>Google IT Support</h3>
              <p>July 2025</p>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-tag">Contact</span>
            <h2 className="section-title">Let's Work Together</h2>
          </div>
          <div className="contact-grid">
            <div className="contact-card">
              <div className="contact-icon">📞</div>
              <h3>Phone</h3>
              <a href="tel:+6402885249892">+64 02885249892</a>
            </div>
            <div className="contact-card">
              <div className="contact-icon">✉️</div>
              <h3>Email</h3>
              <a href="mailto:jiayuqi369@gmail.com">jiayuqi369@gmail.com</a>
            </div>
            <div className="contact-card">
              <div className="contact-icon">📍</div>
              <h3>Location</h3>
              <p>Hamilton, New Zealand</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2025 Yuqi Jia. Crafted with passion.</p>
        </div>
      </footer>
    </div>
  )
}

export default App
