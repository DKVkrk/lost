import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/home.css";
import {
  FaKey,
  FaWallet,
  FaPhone,
  FaBook,
  FaLock,
  FaShieldAlt,
  FaComment,
  FaSearch,
  FaUserPlus,
  FaSignInAlt,
  FaCheck,
  FaArrowRight,
  FaUsers,
  FaGraduationCap,
  FaBuilding,
  FaHome,
  FaCalendarAlt
} from "react-icons/fa";
import { MdLocationOn, MdVerified, MdSecurity } from "react-icons/md";

const Home = () => {
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeFeature, setActiveFeature] = useState(0);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    
    // Auto-rotate features
    const interval = setInterval(() => {
      setActiveFeature(prev => (prev + 1) % 3);
    }, 3000);
    
    return () => {
      window.removeEventListener("scroll", handleScroll);
      clearInterval(interval);
    };
  }, []);

  const features = [
    {
      icon: <FaSearch />,
      title: "Post Lost Items",
      description: "Report lost items with images, location, and detailed descriptions.",
      color: "#4361ee"
    },
    {
      icon: <FaKey />,
      title: "Claim Found Items",
      description: "Found something? Help return it to the rightful owner securely.",
      color: "#3a0ca3"
    },
    {
      icon: <FaComment />,
      title: "Secure Messaging",
      description: "Chat safely without sharing personal contact information.",
      color: "#4cc9f0"
    }
  ];

  const stats = [
    { number: "25K+", label: "Items Reunited", icon: "🔄" },
    { number: "50K+", label: "Happy Users", icon: "😊" },
    { number: "98%", label: "Success Rate", icon: "📈" },
    { number: "24/7", label: "Active Support", icon: "🛡️" }
  ];

  const testimonials = [
    {
      name: "Sarah Johnson",
      role: "University Student",
      text: "Found my lost laptop in just 2 hours! This platform saved my semester.",
      avatar: "👩‍🎓"
    },
    {
      name: "Michael Chen",
      role: "Office Manager",
      text: "Our office lost & found process is now 10x more efficient. Highly recommended!",
      avatar: "👨‍💼"
    },
    {
      name: "Emma Rodriguez",
      role: "Community Resident",
      text: "Returned a lost wallet and made someone's week! Feels great to help.",
      avatar: "👩"
    }
  ];

  const communities = [
    { icon: <FaGraduationCap />, name: "Universities", count: "500+" },
    { icon: <FaBuilding />, name: "Corporate Offices", count: "200+" },
    { icon: <FaHome />, name: "Residential Areas", count: "300+" },
    { icon: <FaCalendarAlt />, name: "Events & Venues", count: "150+" }
  ];

  const steps = [
    { number: 1, title: "Post Item", description: "Report lost or found item with details" },
    { number: 2, title: "Match & Verify", description: "Our system connects you securely" },
    { number: 3, title: "Chat Safely", description: "Communicate through secure messaging" },
    { number: 4, title: "Reunite", description: "Return item with verification" }
  ];

  return (
    <div className="home-container">
      {/* Navigation */}
      <nav className={`navbar ${isScrolled ? "navbar-scrolled" : ""}`}>
        <div className="nav-container">
          <div className="nav-logo" onClick={() => navigate("/")}>
            <div className="logo-icon-wrapper">
              <span className="logo-icon">🔍</span>
            </div>
            <span className="logo-text">Lost & Found</span>
          </div>

          <div className="nav-links">
            <a href="#features">Features</a>
            <a href="#how-it-works">How It Works</a>
            <a href="#communities">Communities</a>
            <a href="#testimonials">Testimonials</a>
          </div>

          <div className="nav-buttons">
            <button
              className="nav-btn login-btn"
              onClick={() => navigate("/login")}
            >
              <FaSignInAlt /> Login
            </button>
            <button
              className="nav-btn signup-btn"
              onClick={() => navigate("/signup")}
            >
              <FaUserPlus /> Sign Up
            </button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="badge-icon">✨</span>
            Trusted by 50,000+ users worldwide
          </div>
          
          <h1 className="hero-title">
            <span className="title-line">Lost Something?</span>
            <span className="title-line highlight">Found Something?</span>
          </h1>
          
          <p className="hero-subtitle">
            Reuniting lost belongings with their rightful owners —{" "}
            <span className="highlight-text">quickly</span>,{" "}
            <span className="highlight-text">safely</span>, and{" "}
            <span className="highlight-text">securely</span>.
          </p>
          
          <p className="hero-description">
            Join our community of helpful people making a difference every day. 
            Whether you've lost something valuable or found an item, we're here to help.
          </p>
          
          <div className="hero-buttons">
            <button
              className="btn-primary hero-btn"
              onClick={() => navigate("/signup")}
            >
              <span>Get Started Free</span>
              <FaArrowRight className="btn-icon" />
            </button>
            <button
              className="btn-secondary hero-btn"
              onClick={() => document.getElementById('features').scrollIntoView({ behavior: 'smooth' })}
            >
              <span>Learn More</span>
            </button>
          </div>
          
          <div className="hero-stats">
            {stats.map((stat, index) => (
              <div key={index} className="stat-item">
                <div className="stat-icon">{stat.icon}</div>
                <div className="stat-content">
                  <div className="stat-number">{stat.number}</div>
                  <div className="stat-label">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="hero-visual">
          <div className="floating-cards">
            <div className="floating-card lost">
              <div className="card-badge lost-badge">Lost</div>
              <div className="card-icon"><FaWallet /></div>
              <div className="card-title">Black Wallet</div>
              <div className="card-location"><MdLocationOn /> Central Park</div>
              <div className="card-time">2 hours ago</div>
            </div>
            
            <div className="floating-card found">
              <div className="card-badge found-badge">Found</div>
              <div className="card-icon"><FaKey /></div>
              <div className="card-title">Car Keys</div>
              <div className="card-location"><MdLocationOn /> Coffee Shop</div>
              <div className="card-time">Just now</div>
            </div>
            
            <div className="floating-card secure">
              <div className="card-badge secure-badge">Secure</div>
              <div className="card-icon"><FaLock /></div>
              <div className="card-title">Verified Return</div>
              <div className="card-status">Verification Complete</div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose Our Platform</h2>
          <p className="section-subtitle">
            Everything you need to recover or return lost items efficiently
          </p>
        </div>
        
        <div className="features-grid">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className={`feature-card ${index === activeFeature ? 'active' : ''}`}
              style={{ '--feature-color': feature.color }}
              onMouseEnter={() => setActiveFeature(index)}
            >
              <div className="feature-icon-wrapper">
                {feature.icon}
              </div>
              <h3 className="feature-title">{feature.title}</h3>
              <p className="feature-description">{feature.description}</p>
              <div className="feature-highlight"></div>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stats-grid">
          {stats.map((stat, index) => (
            <div key={index} className="stat-card">
              <div className="stat-icon-large">{stat.icon}</div>
              <div className="stat-number-large">{stat.number}</div>
              <div className="stat-label-large">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="steps-section">
        <div className="section-header">
          <h2 className="section-title">How It Works</h2>
          <p className="section-subtitle">Simple steps to reunite lost items</p>
        </div>
        
        <div className="steps-container">
          {steps.map((step, index) => (
            <div key={index} className="step-card">
              <div className="step-number">{step.number}</div>
              <div className="step-content">
                <h3 className="step-title">{step.title}</h3>
                <p className="step-description">{step.description}</p>
              </div>
              {index < steps.length - 1 && (
                <div className="step-connector">
                  <div className="connector-line"></div>
                  <div className="connector-arrow">→</div>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Security Section */}
      <section className="security-section">
        <div className="security-content">
          <div className="security-icon">
            <MdSecurity />
          </div>
          <h2 className="security-title">Your Safety is Our Priority</h2>
          <p className="security-description">
            We implement multiple layers of security to ensure safe returns. 
            Your privacy is protected throughout the entire process.
          </p>
          
          <div className="security-features">
            <div className="security-feature">
              <FaCheck className="check-icon" />
              <span>End-to-end encrypted messaging</span>
            </div>
            <div className="security-feature">
              <FaCheck className="check-icon" />
              <span>Identity verification system</span>
            </div>
            <div className="security-feature">
              <FaCheck className="check-icon" />
              <span>Secure meetup suggestions</span>
            </div>
            <div className="security-feature">
              <FaCheck className="check-icon" />
              <span>No personal details shared</span>
            </div>
          </div>
        </div>
      </section>

      {/* Communities */}
      <section id="communities" className="communities-section">
        <div className="section-header">
          <h2 className="section-title">Trusted by Communities</h2>
          <p className="section-subtitle">Join thousands across various sectors</p>
        </div>
        
        <div className="communities-grid">
          {communities.map((community, index) => (
            <div key={index} className="community-card">
              <div className="community-icon">{community.icon}</div>
              <h3 className="community-name">{community.name}</h3>
              <div className="community-count">{community.count} Active</div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="testimonials-section">
        <div className="section-header">
          <h2 className="section-title">Success Stories</h2>
          <p className="section-subtitle">What our community members say</p>
        </div>
        
        <div className="testimonials-grid">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="testimonial-card">
              <div className="testimonial-avatar">{testimonial.avatar}</div>
              <p className="testimonial-text">"{testimonial.text}"</p>
              <div className="testimonial-author">
                <h4>{testimonial.name}</h4>
                <span>{testimonial.role}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-container">
          <h2 className="cta-title">Ready to Make a Difference?</h2>
          <p className="cta-subtitle">
            Join <span className="highlight-text">50,000+</span> helpful individuals 
            who've made lost items a thing of the past.
          </p>
          
          <div className="cta-buttons">
            <button
              className="btn-primary btn-cta"
              onClick={() => navigate("/signup")}
            >
              <FaUserPlus /> Create Free Account
            </button>
            <button
              className="btn-secondary btn-cta"
              onClick={() => navigate("/login")}
            >
              <FaSignInAlt /> Login to Account
            </button>
          </div>
          
          <div className="cta-features">
            <span className="cta-feature">✓ No credit card required</span>
            <span className="cta-feature">✓ Free forever plan</span>
            <span className="cta-feature">✓ 24/7 Support</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-container">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="footer-logo">
                <span className="logo-icon">🔍</span>
                <span className="logo-text">Lost & Found</span>
              </div>
              <p className="footer-tagline">
                Reuniting what matters, one item at a time.
              </p>
            </div>
            
            <div className="footer-links">
              <div className="footer-column">
                <h4>Platform</h4>
                <a href="#features">Features</a>
                <a href="#how-it-works">How It Works</a>
                <a href="#testimonials">Testimonials</a>
                <a href="#communities">Communities</a>
              </div>
              
              <div className="footer-column">
                <h4>Company</h4>
                <a href="#about">About Us</a>
                <a href="#careers">Careers</a>
                <a href="#blog">Blog</a>
                <a href="#contact">Contact</a>
              </div>
              
              <div className="footer-column">
                <h4>Support</h4>
                <a href="#help">Help Center</a>
                <a href="#safety">Safety Guide</a>
                <a href="#privacy">Privacy Policy</a>
                <a href="#terms">Terms of Service</a>
              </div>
            </div>
          </div>
          
          <div className="footer-bottom">
            <p>© {new Date().getFullYear()} Lost & Found Platform. All rights reserved.</p>
            <div className="footer-social">
              <span className="social-text">Connect with us:</span>
              <div className="social-icons">
                <span className="social-icon">🐦</span>
                <span className="social-icon">📘</span>
                <span className="social-icon">📷</span>
                <span className="social-icon">💼</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Home;