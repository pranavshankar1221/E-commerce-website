import { useState } from "react";

function Register({ switchToLogin }) {
  const [formData, setFormData] = useState({ username: "", email: "", password: "" });
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [passwordStrength, setPasswordStrength] = useState(0);

  const checkPasswordStrength = (password) => {
    let strength = 0;
    if (password.length >= 6) strength += 1;
    if (password.match(/[a-z]/) && password.match(/[A-Z]/)) strength += 1;
    if (password.match(/\d/)) strength += 1;
    if (password.match(/[^\w\s]/)) strength += 1;
    return strength;
  };

  const handlePasswordChange = (e) => {
    const password = e.target.value;
    setFormData({...formData, password});
    setPasswordStrength(checkPasswordStrength(password));
  };

  const getStrengthColor = () => {
    switch(passwordStrength) {
      case 1: return '#e74c3c';
      case 2: return '#f39c12';
      case 3: return '#f1c40f';
      case 4: return '#27ae60';
      default: return '#bdc3c7';
    }
  };

  const getStrengthText = () => {
    switch(passwordStrength) {
      case 1: return 'Weak';
      case 2: return 'Fair';
      case 3: return 'Good';
      case 4: return 'Strong';
      default: return '';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    setIsLoading(true);
    
    if (formData.password.length < 6) {
      setError("Password must be at least 6 characters long");
      setIsLoading(false);
      return;
    }
    
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });
      
      const data = await response.json();
      if (response.ok) {
        setSuccess("Registration successful! Redirecting to login...");
        setFormData({ username: "", email: "", password: "" });
        setTimeout(() => switchToLogin(), 2000);
      } else {
        setError(data.message);
      }
    } catch (error) {
      setError("Network error. Please check if the server is running.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="auth-container">
      <form className="auth-form" onSubmit={handleSubmit}>
        <div className="auth-header">
          <h2>Join ShopEase! 🎉</h2>
          <p>Create your account to get started</p>
        </div>
        
        {error && <div className="error">❌ {error}</div>}
        {success && <div className="success">✓ {success}</div>}
        
        <div className="input-group">
          <input
            type="text"
            placeholder="Choose a username"
            value={formData.username}
            onChange={(e) => setFormData({...formData, username: e.target.value})}
            required
            disabled={isLoading}
            minLength={3}
          />
          <span className="input-icon">👤</span>
        </div>
        
        <div className="input-group">
          <input
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={(e) => setFormData({...formData, email: e.target.value})}
            required
            disabled={isLoading}
          />
          <span className="input-icon">📧</span>
        </div>
        
        <div className="input-group">
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Create a strong password"
            value={formData.password}
            onChange={handlePasswordChange}
            required
            disabled={isLoading}
            minLength={6}
          />
          <span 
            className="input-icon password-toggle" 
            onClick={() => setShowPassword(!showPassword)}
          >
            {showPassword ? "🙈" : "👁️"}
          </span>
        </div>
        
        {formData.password && (
          <div className="password-strength">
            <div className="strength-bar">
              <div 
                className="strength-fill" 
                style={{ 
                  width: `${(passwordStrength / 4) * 100}%`,
                  backgroundColor: getStrengthColor()
                }}
              ></div>
            </div>
            <span className="strength-text" style={{ color: getStrengthColor() }}>
              {getStrengthText()}
            </span>
          </div>
        )}
        
        <button type="submit" disabled={isLoading} className={isLoading ? "loading" : ""}>
          {isLoading ? "Creating Account..." : "Create Account"}
        </button>
        
        <div className="auth-footer">
          <p>Already have an account? <span onClick={switchToLogin} className="link">Sign In</span></p>
        </div>
      </form>
    </div>
  );
}

export default Register;