import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaGithub,
  FaFacebook,
  FaArrowRight,
  FaUser,
  FaLock,
  FaEnvelope,
  FaShieldAlt,
  FaCheckCircle
} from "react-icons/fa";
import { MdEmail, MdLock, MdArrowForward } from "react-icons/md";
import "../styles/login.css";

const Login = () => {
  const navigate = useNavigate();
  
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [rememberMe, setRememberMe] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Animation on mount
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Please enter a valid email address";
    }
    
    if (!formData.password) {
      newErrors.password = "Password is required";
    } else if (formData.password.length < 6) {
      newErrors.password = "Password must be at least 6 characters";
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
    // Clear error when typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Add submission animation
    setIsAnimating(true);
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      Object.values(validationErrors).forEach(error => toast.error(error));
      setIsAnimating(false);
      return;
    }

    setLoading(true);

    try {
      // Show loading animation
      toast.info("Logging you in...", { autoClose: 2000 });
      
      const res = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify(formData)
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || `Login failed with status ${res.status}`);
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      
      if (rememberMe) {
        localStorage.setItem("rememberedEmail", formData.email);
      }
      
      // Success animation and redirect
      toast.success("🎉 Login successful! Welcome back!", {
        position: "top-center",
        autoClose: 1500,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        progress: undefined,
        theme: "colored",
      });
      
      setTimeout(() => {
        navigate("/dashboard");
      }, 1800);

    } catch (err) {
      console.error("❌ Login error:", err);
      toast.error(err.message || "Login failed. Please check your credentials.");
      
      // Shake animation on error
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 500);
      
    } finally {
      setLoading(false);
    }
  };

  const handleSocialLogin = (provider) => {
    toast.info(`Login with ${provider} coming soon!`, {
      icon: "🔜",
      position: "top-right"
    });
  };

  const handleForgotPassword = () => {
    toast.info("Password reset feature coming soon!", {
      icon: "🔐",
      position: "top-center"
    });
  };

  const demoLogin = () => {
    setFormData({
      email: "demo@example.com",
      password: "demo123"
    });
    toast.info("Demo credentials filled! Click Login to test.", {
      position: "top-center"
    });
  };

  return (
    <div className="login-container">
      {/* Background animation elements */}
      <div className="background-animation">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
      </div>
      
      <div className={`login-wrapper ${isAnimating ? 'pulse' : ''}`}>
        <div className="login-left">
          <div className="login-brand">
            <div className="logo-container">
              <div className="logo-icon">🔍</div>
              <div className="logo-text">
                <h1>Lost & Found</h1>
                <p>Reuniting what matters</p>
              </div>
            </div>
          </div>
          
          <div className="login-illustration">
            <div className="illustration-content">
              <div className="secure-shield">
                <FaShieldAlt />
              </div>
              <h2>Welcome Back!</h2>
              <p>Secure login to your account</p>
              <div className="illustration-features">
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>Secure & Encrypted</span>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>Fast & Reliable</span>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="login-stats">
            <div className="stat">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat">
              <div className="stat-number">98%</div>
              <div className="stat-label">Satisfaction</div>
            </div>
          </div>
        </div>
        
        <div className="login-right">
          <div className={`login-card ${isAnimating ? 'slide-in' : ''}`}>
            <div className="login-header">
              <h2>Sign In</h2>
              <p className="login-subtitle">Welcome back! Please enter your details</p>
            </div>
            
            <form onSubmit={handleSubmit} className="login-form">
              <div className="form-group">
                <div className="input-group">
                  <div className="input-icon">
                    <MdEmail />
                  </div>
                  <input 
                    name="email" 
                    type="email"
                    placeholder="Email Address" 
                    value={formData.email}
                    onChange={handleChange}
                    className={errors.email ? 'error' : ''}
                    disabled={loading}
                  />
                </div>
                {errors.email && <div className="error-message">{errors.email}</div>}
              </div>
              
              <div className="form-group">
                <div className="input-group">
                  <div className="input-icon">
                    <MdLock />
                  </div>
                  <input 
                    type={showPassword ? "text" : "password"}
                    name="password" 
                    placeholder="Password" 
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? 'error' : ''}
                    disabled={loading}
                  />
                  <button 
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    disabled={loading}
                  >
                    {showPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.password && <div className="error-message">{errors.password}</div>}
              </div>
              
              <div className="form-options">
                <label className="checkbox-container">
                  <input 
                    type="checkbox"
                    checked={rememberMe}
                    onChange={(e) => setRememberMe(e.target.checked)}
                    disabled={loading}
                  />
                  <span className="checkmark"></span>
                  <span className="checkbox-label">Remember me</span>
                </label>
                <button 
                  type="button"
                  className="forgot-password"
                  onClick={handleForgotPassword}
                  disabled={loading}
                >
                  Forgot password?
                </button>
              </div>
              
              <button 
                type="submit" 
                className={`submit-btn ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    <span>Authenticating...</span>
                  </>
                ) : (
                  <>
                    <span>Sign In</span>
                    <MdArrowForward className="btn-arrow" />
                  </>
                )}
              </button>
              
              <div className="demo-section">
                <button 
                  type="button"
                  className="demo-btn"
                  onClick={demoLogin}
                  disabled={loading}
                >
                  <FaUser /> Try Demo Account
                </button>
                <p className="demo-hint">Email: demo@example.com | Password: demo123</p>
              </div>
              
              <div className="divider">
                <span>Or continue with</span>
              </div>
              
              <div className="social-login">
                <button 
                  type="button"
                  className="social-btn google"
                  onClick={() => handleSocialLogin('Google')}
                  disabled={loading}
                >
                  <FaGoogle /> Google
                </button>
                <button 
                  type="button"
                  className="social-btn github"
                  onClick={() => handleSocialLogin('GitHub')}
                  disabled={loading}
                >
                  <FaGithub /> GitHub
                </button>
                <button 
                  type="button"
                  className="social-btn facebook"
                  onClick={() => handleSocialLogin('Facebook')}
                  disabled={loading}
                >
                  <FaFacebook /> Facebook
                </button>
              </div>
            </form>
            
            <div className="login-footer">
              <p>
                Don't have an account?{" "}
                <Link to="/signup" className="signup-link">
                  <span>Sign up now</span>
                  <FaArrowRight className="link-arrow" />
                </Link>
              </p>
              <p className="back-home">
                <Link to="/" className="home-link">
                  ← Back to Home
                </Link>
              </p>
            </div>
          </div>
          

        </div>
      </div>
    </div>
  );
};

export default Login;