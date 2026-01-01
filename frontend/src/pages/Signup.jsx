import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  FaEye,
  FaEyeSlash,
  FaGoogle,
  FaGithub,
  FaArrowRight,
  FaUser,
  FaLock,
  FaEnvelope,
  FaShieldAlt,
  FaCheckCircle
} from "react-icons/fa";
import { MdEmail, MdLock, MdArrowForward, MdPerson } from "react-icons/md";
import "../styles/signup.css";

const Signup = () => {
  const navigate = useNavigate();
  
  const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000/api";
  const BACKEND_URL = import.meta.env.VITE_BACKEND_URL || "http://localhost:5000";

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: ""
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);

  // Animation on mount
  useEffect(() => {
    setIsAnimating(true);
    const timer = setTimeout(() => setIsAnimating(false), 1000);
    return () => clearTimeout(timer);
  }, []);

  const validateForm = () => {
    const newErrors = {};
    
    if (!formData.name.trim()) newErrors.name = "Name is required";
    else if (formData.name.length < 2) newErrors.name = "Name must be at least 2 characters";
    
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
    
    if (!formData.confirmPassword) {
      newErrors.confirmPassword = "Please confirm your password";
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = "Passwords do not match";
    }
    
    if (!agreeToTerms) {
      newErrors.terms = "You must agree to the terms and conditions";
    }
    
    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    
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
      toast.info("Creating your account...", { autoClose: 2000 });
      
      const res = await fetch(`${API_URL}/auth/signup`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password
        })
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data.message || `Signup failed with status ${res.status}`);
      }

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));
      
      // Success animation and redirect
      toast.success("🎉 Account created successfully! Welcome!", {
        position: "top-center",
        autoClose: 1500,
      });
      
      setTimeout(() => {
        navigate("/login");
      }, 1800);

    } catch (err) {
      console.error("❌ Signup error:", err);
      toast.error(err.message || "Signup failed. Please try again.");
      
      // Shake animation on error
      setIsAnimating(true);
      setTimeout(() => setIsAnimating(false), 500);
      
    } finally {
      setLoading(false);
    }
  };

  const handleSocialSignup = (provider) => {
    toast.info(`Sign up with ${provider} coming soon!`, {
      icon: "🔜",
    });
  };

  const demoSignup = () => {
    setFormData({
      name: "Demo User",
      email: "demo@example.com",
      password: "demo123",
      confirmPassword: "demo123"
    });
    setAgreeToTerms(true);
    toast.info("Demo credentials filled! Click Sign Up to test.");
  };

  return (
    <div className="signup-container">
      {/* Background animation elements */}
      <div className="background-animation">
        <div className="floating-circle circle-1"></div>
        <div className="floating-circle circle-2"></div>
        <div className="floating-circle circle-3"></div>
      </div>
      
      <div className={`signup-wrapper ${isAnimating ? 'pulse' : ''}`}>
        <div className="signup-left">
          <div className="signup-brand">
            <div className="logo-container">
              <div className="logo-icon">🔍</div>
              <div className="logo-text">
                <h1>Lost & Found</h1>
                <p>Join our community</p>
              </div>
            </div>
          </div>
          
          <div className="signup-illustration">
            <div className="illustration-content">
              <div className="secure-shield">
                <FaShieldAlt />
              </div>
              <h2>Create Account</h2>
              <p>Join thousands helping each other</p>
              <div className="illustration-features">
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>Secure & Encrypted</span>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>Free Forever</span>
                </div>
                <div className="feature">
                  <FaCheckCircle className="feature-icon" />
                  <span>24/7 Support</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="signup-stats">
            <div className="stat">
              <div className="stat-number">50K+</div>
              <div className="stat-label">Active Users</div>
            </div>
            <div className="stat">
              <div className="stat-number">25K+</div>
              <div className="stat-label">Items Reunited</div>
            </div>
          </div>
        </div>
        
        <div className="signup-right">
          <div className={`signup-card ${isAnimating ? 'slide-in' : ''}`}>
            <div className="signup-header">
              <h2>Create Account</h2>
              <p className="signup-subtitle">Start your journey with us</p>
            </div>
            
            <form onSubmit={handleSubmit} className="signup-form">
              {/* Name Field */}
              <div className="form-group">
                <div className="input-group">
                  <div className="input-icon">
                    <MdPerson />
                  </div>
                  <input 
                    name="name" 
                    type="text"
                    placeholder="Full Name" 
                    value={formData.name}
                    onChange={handleChange}
                    className={errors.name ? 'error' : ''}
                    disabled={loading}
                  />
                </div>
                {errors.name && <div className="error-message">{errors.name}</div>}
              </div>
              
              {/* Email Field */}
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
              
              {/* Password Field */}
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
              
              {/* Confirm Password Field */}
              <div className="form-group">
                <div className="input-group">
                  <div className="input-icon">
                    <MdLock />
                  </div>
                  <input 
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword" 
                    placeholder="Confirm Password" 
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={errors.confirmPassword ? 'error' : ''}
                    disabled={loading}
                  />
                  <button 
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    disabled={loading}
                  >
                    {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <div className="error-message">{errors.confirmPassword}</div>
                )}
              </div>
              
              {/* Terms Agreement */}
              <div className="form-group terms-group">
                <label className="checkbox-container">
                  <input 
                    type="checkbox"
                    checked={agreeToTerms}
                    onChange={(e) => setAgreeToTerms(e.target.checked)}
                    disabled={loading}
                  />
                  <span className="checkmark"></span>
                  <span className="checkbox-label">
                    I agree to the{" "}
                    <Link to="/terms" className="terms-link">Terms</Link>
                    {" "}and{" "}
                    <Link to="/privacy" className="terms-link">Privacy Policy</Link>
                  </span>
                </label>
                {errors.terms && <div className="error-message">{errors.terms}</div>}
              </div>
              
              {/* Submit Button */}
              <button 
                type="submit" 
                className={`submit-btn ${loading ? 'loading' : ''}`}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <div className="spinner"></div>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <>
                    <span>Create Account</span>
                    <MdArrowForward className="btn-arrow" />
                  </>
                )}
              </button>
              
              {/* Demo Section */}
              <div className="demo-section">
                <button 
                  type="button"
                  className="demo-btn"
                  onClick={demoSignup}
                  disabled={loading}
                >
                  <FaUser /> Try Demo Account
                </button>
                <p className="demo-hint">demo@example.com | demo123</p>
              </div>
              
              <div className="divider">
                <span>Or sign up with</span>
              </div>
              
              {/* Social Signup */}
              <div className="social-signup">
                <button 
                  type="button"
                  className="social-btn google"
                  onClick={() => handleSocialSignup('Google')}
                  disabled={loading}
                >
                  <FaGoogle /> Google
                </button>
                <button 
                  type="button"
                  className="social-btn github"
                  onClick={() => handleSocialSignup('GitHub')}
                  disabled={loading}
                >
                  <FaGithub /> GitHub
                </button>
              </div>
            </form>
            
            <div className="signup-footer">
              <p>
                Already have an account?{" "}
                <Link to="/login" className="login-link">
                  <span>Sign in here</span>
                  <FaArrowRight className="link-arrow" />
                </Link>
              </p>
              <p className="home-link">
                <Link to="/">← Back to Home</Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;