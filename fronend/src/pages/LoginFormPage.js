import React, { useContext } from "react";
import LoginForm from "../components/LoginForm";
import AuthContext from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import {
  Edit,
  Star,
  MenuBook,
  ChatBubbleOutline,
  WavingHand,
} from "@mui/icons-material";

const LoginPage = () => {
  const { user, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  return (
    <div className="auth-page">
      {!user ? (
        <div className="auth-container">
          <div className="auth-header">
            <h1>Welcome Back!</h1>
            <p className="description">Sign in to your account to continue sharing your stories</p>
          </div>

          <LoginForm setUser={setUser} />

          <div className="auth-footer">
            <p>
              Don't have an account?{" "}
              <Link to="/register" className="auth-link">
                Sign up here
              </Link>
            </p>
            <div className="features-highlight">
              <h3>Why join MyBlog?</h3>
              <ul>
                <li>
                  <Edit
                    sx={{
                      fontSize: 18,
                      marginRight: 1,
                      verticalAlign: "text-bottom",
                    }}
                  />{" "}
                  Share your thoughts and experiences
                </li>
                <li>
                  <Star
                    sx={{
                      fontSize: 18,
                      marginRight: 1,
                      verticalAlign: "text-bottom",
                    }}
                  />{" "}
                  Connect with like-minded writers
                </li>
                <li>
                  <MenuBook
                    sx={{
                      fontSize: 18,
                      marginRight: 1,
                      verticalAlign: "text-bottom",
                    }}
                  />{" "}
                  Discover amazing stories
                </li>
                <li>
                  <ChatBubbleOutline
                    sx={{
                      fontSize: 18,
                      marginRight: 1,
                      verticalAlign: "text-bottom",
                    }}
                  />{" "}
                  Engage with the community
                </li>
              </ul>
            </div>
          </div>
        </div>
      ) : (
        <div className="logged-in-message">
          <div className="welcome-card">
            <h2>
              Welcome back, {user.name}!{" "}
              <WavingHand
                sx={{
                  fontSize: 32,
                  verticalAlign: "text-bottom",
                  color: "#f39c12",
                }}
              />
            </h2>
            <p>You are already logged in. Ready to create something amazing?</p>
            <div className="action-buttons">
              <button onClick={() => navigate("/")} className="btn-primary">
                Go to Home
              </button>
              <button
                onClick={() => navigate("/create")}
                className="btn-secondary"
              >
                Create New Post
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default LoginPage;
