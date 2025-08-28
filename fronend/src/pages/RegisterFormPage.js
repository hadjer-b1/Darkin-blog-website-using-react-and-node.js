import React, { useState, useContext } from "react";
import { register } from "../api/authApi";
import AuthContext from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { Edit, Handshake, TrendingUp, Lightbulb } from "@mui/icons-material";

const RegisterPage = () => {
  const { setUser } = useContext(AuthContext);
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters long");
      return;
    }

    try {
      const data = await register({ name, email, password });
      setUser(data);
      localStorage.setItem("userInfo", JSON.stringify(data));
      navigate("/");
    } catch (err) {
      setError(err.response?.data?.message || "Registration failed");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <div className="auth-header">
          <h1>Join MyBlog Community</h1>
          <p>Create your account and start your writing journey today</p>
        </div>

        <div className="form-container">
          {error && <div className="alert error">{error}</div>}
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Full Name</label>
              <input
                id="name"
                type="text"
                placeholder="Enter your full name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
                minLength={2}
              />
            </div>

            <div className="form-group">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                type="email"
                placeholder="Enter your email address"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="password">Password</label>
              <input
                id="password"
                type="password"
                placeholder="Create a strong password (min 6 characters)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <div className="form-group">
              <label htmlFor="confirmPassword">Confirm Password</label>
              <input
                id="confirmPassword"
                type="password"
                placeholder="Confirm your password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                minLength={6}
              />
            </div>

            <button type="submit" className="btn-primary btn-full">
              Create Account
            </button>
          </form>
        </div>

        <div className="auth-footer">
          <p>
            Already have an account?{" "}
            <Link to="/login" className="auth-link">
              Sign in here
            </Link>
          </p>
          <div className="benefits-section">
            <h3>What you'll get:</h3>
            <div className="benefits-grid">
              <div className="benefit-item">
                <Edit
                  className="benefit-icon"
                  sx={{ fontSize: 24, color: "#3498db" }}
                />
                <span>Write & Publish</span>
              </div>
              <div className="benefit-item">
                <Handshake
                  className="benefit-icon"
                  sx={{ fontSize: 24, color: "#27ae60" }}
                />
                <span>Connect</span>
              </div>
              <div className="benefit-item">
                <TrendingUp
                  className="benefit-icon"
                  sx={{ fontSize: 24, color: "#e74c3c" }}
                />
                <span>Grow Audience</span>
              </div>
              <div className="benefit-item">
                <Lightbulb
                  className="benefit-icon"
                  sx={{ fontSize: 24, color: "#f39c12" }}
                />
                <span>Get Inspired</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
