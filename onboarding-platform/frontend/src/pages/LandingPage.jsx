import { useState, useEffect, useRef } from 'react';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { Moon, Sun, Menu, X, ArrowRight, Zap, Users, BarChart3, Lock, Sparkles } from 'lucide-react';
import LoginModal from '../components/auth/LoginModal';
import './LandingPage.css';

// Particle System Component
function ParticleField() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    class Particle {
      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 2 + 0.5;
        this.speedX = Math.random() * 0.5 - 0.25;
        this.speedY = Math.random() * 0.5 - 0.25;
        this.opacity = Math.random() * 0.5 + 0.2;
      }

      update() {
        this.x += this.speedX;
        this.y += this.speedY;

        if (this.x > canvas.width) this.x = 0;
        if (this.x < 0) this.x = canvas.width;
        if (this.y > canvas.height) this.y = 0;
        if (this.y < 0) this.y = canvas.height;
      }

      draw() {
        ctx.fillStyle = `rgba(99, 102, 241, ${this.opacity})`;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      for (let particle of particles) {
        particle.update();
        particle.draw();
      }

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 150) {
            ctx.strokeStyle = `rgba(99, 102, 241, ${0.1 * (1 - distance / 150)})`;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return <canvas ref={canvasRef} className="particle-canvas" />;
}

export default function LandingPage() {
  const { dark, toggle } = useTheme();
  const { user } = useAuth();
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [hoveredFeature, setHoveredFeature] = useState(null);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const features = [
    {
      icon: Zap,
      title: 'Lightning Fast Onboarding',
      desc: 'Streamline employee onboarding with AI-powered workflows and automated document verification.',
      color: 'from-blue-500 to-cyan-500',
      bgGradient: 'bg-gradient-to-br from-blue-500/20 to-cyan-500/20',
      number: '01'
    },
    {
      icon: Users,
      title: 'Intelligent Team Management',
      desc: 'Manage team onboarding, schedule meetings, and track progress with real-time insights.',
      color: 'from-purple-500 to-pink-500',
      bgGradient: 'bg-gradient-to-br from-purple-500/20 to-pink-500/20',
      number: '02'
    },
    {
      icon: BarChart3,
      title: 'Predictive AI Analytics',
      desc: 'Predict attrition risks, analyze sentiment, and make data-driven decisions instantly.',
      color: 'from-emerald-500 to-teal-500',
      bgGradient: 'bg-gradient-to-br from-emerald-500/20 to-teal-500/20',
      number: '03'
    },
    {
      icon: Lock,
      title: 'Enterprise Security',
      desc: 'Role-based access control, encrypted data, and compliance with industry standards.',
      color: 'from-orange-500 to-red-500',
      bgGradient: 'bg-gradient-to-br from-orange-500/20 to-red-500/20',
      number: '04'
    }
  ];

  const stats = [
    { number: '50+', label: 'Active Employees' },
    { number: '3', label: 'User Roles' },
    { number: '100%', label: 'AI Powered' },
    { number: '24/7', label: 'Available' }
  ];

  return (
    <div className={`landing-page ${dark ? 'dark-mode' : 'light-mode'}`}>
      {/* Particle Background */}
      <ParticleField />

      {/* Animated Background */}
      <div className="background-container">
        <div className="gradient-orb orb-1"></div>
        <div className="gradient-orb orb-2"></div>
        <div className="gradient-orb orb-3"></div>
        <div className="animated-grid"></div>
      </div>

      {/* Header/Navigation */}
      <header className={`header ${dark ? 'dark' : 'light'}`}>
        <nav className="nav-container">
          {/* Logo */}
          <div className="logo-section">
            <div className="logo-icon">
              <Sparkles size={24} />
            </div>
            <span className="logo-text">NexaWorks</span>
          </div>

          {/* Desktop Navigation */}
          <div className="nav-links hidden md:flex">
            <a href="#home" className="nav-link">Home</a>
            <a href="#features" className="nav-link">Features</a>
            <a href="#solutions" className="nav-link">Solutions</a>
            <a href="#workflow" className="nav-link">Workflow</a>
          </div>

          {/* Actions */}
          <div className="nav-actions">
            <button
              onClick={toggle}
              className={`theme-toggle ${dark ? 'dark' : 'light'}`}
              aria-label="Toggle theme"
            >
              {dark ? <Sun size={20} /> : <Moon size={20} />}
            </button>

            {!user && (
              <button
                onClick={() => setShowLoginModal(true)}
                className="btn-signin"
              >
                Sign In
              </button>
            )}

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="menu-toggle md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </nav>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className={`mobile-menu ${dark ? 'dark' : 'light'}`}>
            <a href="#home" className="mobile-link">Home</a>
            <a href="#features" className="mobile-link">Features</a>
            <a href="#solutions" className="mobile-link">Solutions</a>
            <a href="#workflow" className="mobile-link">Workflow</a>
            {!user && (
              <button
                onClick={() => {
                  setShowLoginModal(true);
                  setMobileMenuOpen(false);
                }}
                className="btn-signin w-full"
              >
                Sign In
              </button>
            )}
          </div>
        )}
      </header>

      {/* Hero Section - Redesigned */}
      <section id="home" className="hero-section">
        <div className="hero-content">
          <div className="hero-text">
            <div className="hero-badge">
              <Sparkles size={16} />
              <span>AI-Powered Onboarding Platform</span>
            </div>

            <h1 className="hero-title">
              <span className="text-animation">Transform</span>
              <br />
              <span className="text-animation animation-delay-1">Your</span>
              <br />
              <span className="gradient-text">Hiring Journey</span>
            </h1>

            <p className="hero-subtitle">
              Experience the future of employee onboarding with intelligent automation, real-time analytics, and seamless collaboration. Built for teams that move fast.
            </p>

            <div className="hero-buttons">
              <button
                onClick={() => setShowLoginModal(true)}
                className="btn-primary interactive-btn"
              >
                <span>Get Started</span>
                <ArrowRight size={20} />
              </button>
              <button className="btn-secondary interactive-btn">
                <span>Explore More</span>
              </button>
            </div>
          </div>

          {/* Interactive 3D Visual */}
          <div className="hero-visual">
            <div className="interactive-cube">
              <div className="cube-face face-1"></div>
              <div className="cube-face face-2"></div>
              <div className="cube-face face-3"></div>
              <div className="cube-face face-4"></div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="scroll-indicator">
          <div className="scroll-dot"></div>
          <span>Scroll to explore</span>
        </div>
      </section>

      {/* Features Section - Grid with Numbers */}
      <section id="features" className="features-section">
        <div className="section-header">
          <h2 className="section-title">Why Choose NexaWorks?</h2>
          <p className="section-subtitle">Cutting-edge features built for modern teams</p>
        </div>

        <div className="features-grid-advanced">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <div
                key={i}
                className="feature-card-advanced"
                onMouseEnter={() => setHoveredFeature(i)}
                onMouseLeave={() => setHoveredFeature(null)}
              >
                <div className={`feature-bg ${feature.bgGradient}`}></div>
                
                <div className="feature-number">{feature.number}</div>
                
                <div className="feature-header">
                  <div className={`feature-icon-advanced bg-gradient-to-br ${feature.color}`}>
                    <Icon size={32} />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                </div>

                <p className="feature-desc">{feature.desc}</p>

                <div className="feature-link">
                  Learn more <ArrowRight size={16} />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Interactive Stats Section */}
      <section className="stats-section">
        <h2 className="stats-title">Trusted by Innovative Teams</h2>
        <div className="stats-grid">
          {[
            { value: '50+', label: 'Active Employees' },
            { value: '99.9%', label: 'Uptime' },
            { value: '3', label: 'Core Roles' },
            { value: '24/7', label: 'Support' }
          ].map((stat, i) => (
            <div key={i} className="stat-item" style={{ animationDelay: `${i * 0.1}s` }}>
              <div className="stat-value">{stat.value}</div>
              <div className="stat-label">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Solutions Section */}
      <section id="solutions" className="solutions-section">
        <div className="section-header">
          <h2 className="section-title">Solutions for Every Role</h2>
          <p className="section-subtitle">Customized experiences built for success</p>
        </div>

        <div className="solutions-grid-advanced">
          {[
            { 
              role: 'Employees', 
              icon: '👤', 
              color: 'from-emerald-500',
              desc: 'Dashboard, task tracking, document upload, progress monitoring'
            },
            { 
              role: 'HR Managers', 
              icon: '👥', 
              color: 'from-purple-500',
              desc: 'Full control, analytics, risk assessment, team management'
            },
            { 
              role: 'Managers', 
              icon: '📊', 
              color: 'from-blue-500',
              desc: 'Team overview, progress tracking, 1:1 scheduling, insights'
            },
          ].map((sol, i) => (
            <div key={i} className={`solution-card-advanced bg-gradient-to-br ${sol.color}`}>
              <div className="solution-bg-effect"></div>
              <div className="solution-icon">{sol.icon}</div>
              <h3 className="solution-title">{sol.role}</h3>
              <p className="solution-desc">{sol.desc}</p>
              <div className="solution-action">Get Access → </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section - Enhanced */}
      <section className="cta-section-enhanced">
        <div className="cta-content">
          <h2 className="cta-title">Ready to Transform?</h2>
          <p className="cta-subtitle">Join hundreds of teams revolutionizing their onboarding process with AI.</p>
          
          <div className="cta-input-group">
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="cta-input"
            />
            <button className="cta-button">Start Free Trial</button>
          </div>

          <p className="cta-note">✨ No credit card required. Start in seconds.</p>
        </div>
      </section>

      {/* Footer */}
      <footer className={`footer ${dark ? 'dark' : 'light'}`}>
        <div className="footer-content">
          <div className="footer-section">
            <h4>NexaWorks</h4>
            <p>AI-powered employee onboarding platform</p>
          </div>
          <div className="footer-section">
            <h5>Product</h5>
            <a href="#features">Features</a>
            <a href="#pricing">Pricing</a>
            <a href="#docs">Documentation</a>
          </div>
          <div className="footer-section">
            <h5>Company</h5>
            <a href="#about">About</a>
            <a href="#blog">Blog</a>
            <a href="#careers">Careers</a>
          </div>
          <div className="footer-section">
            <h5>Legal</h5>
            <a href="#privacy">Privacy</a>
            <a href="#terms">Terms</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 NexaWorks. Transforming onboarding, one team at a time.</p>
        </div>
      </footer>

      {/* Login Modal */}
      {showLoginModal && (
        <LoginModal onClose={() => setShowLoginModal(false)} />
      )}
    </div>
  );
}
