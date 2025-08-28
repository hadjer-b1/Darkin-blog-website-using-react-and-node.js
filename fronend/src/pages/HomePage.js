import React from "react";
import PostsList from "../components/PostsList";
import "../global.css";

const HomePage = () => {
  return (
    <div className="home-page">
      <div className="hero-section">
        <h1>Hey there! Welcome to <span className="highlight">Darkin</span></h1>
        <p className="hero-subtitle">
          This is your space to explore, read, and share awesome stories. 
        Whether it’s tech, lifestyle, or something totally random, you’ll find it here.
        </p>
        <div className="hero-stats">
          <div className="stat-item">
            <span className="stat-number">1000+</span>
            <span className="stat-label">Stories</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">500+</span>
            <span className="stat-label">Writers</span>
          </div>
          <div className="stat-item">
            <span className="stat-number">10k+</span>
            <span className="stat-label">Readers</span>
          </div>
        </div>
      </div>

      <div className="featured-section">
        <h2>Latest Stories</h2>
        <p className="section-subtitle">
          Check out the most recent posts from our community
        </p>
      </div>

      <PostsList />

      <div className="cta-section">
        <h3>Ready to share your story?</h3>
        <p>
          Join our community of writers and start publishing your amazing
          content today!
        </p>
        <button className="cta-button">Get Started</button>
      </div>
    </div>
  );
};

export default HomePage;
