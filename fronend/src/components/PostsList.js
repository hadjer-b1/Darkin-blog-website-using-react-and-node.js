import React, { useState, useEffect } from "react";
import { getPosts } from "../api/postApi";
import PostCard from "./PostCard";
import { SentimentDissatisfied, Edit } from "@mui/icons-material";

const PostsList = () => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        const data = await getPosts();
        setPosts(data);
        setError("");
      } catch (err) {
        console.error("Error fetching posts:", err);
        setError("Failed to load posts. Please try again later.");
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();
  }, []);

  if (loading) {
    return (
      <div className="posts-list-container">
        <div className="loading-state">
          <div className="loading-spinner"></div>
          <p>Loading amazing stories...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="posts-list-container">
        <div className="error-state">
          <SentimentDissatisfied
            className="error-icon"
            sx={{ fontSize: 64, color: "#e74c3c" }}
          />
          <h3>Oops! Something went wrong</h3>
          <p>{error}</p>
          <button
            className="btn-primary"
            onClick={() => window.location.reload()}
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (posts.length === 0) {
    return (
      <div className="posts-list-container">
        <div className="empty-state">
          <Edit
            className="empty-icon"
            sx={{ fontSize: 64, color: "#3498db" }}
          />
          <h3>No stories yet!</h3>
          <p>
            Be the first to share your thoughts and experiences with the
            community.
          </p>
          <button
            className="btn-primary"
            onClick={() => (window.location.href = "/create")}
          >
            Write First Post
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="posts-list-container">
      <div className="posts-grid">
        {posts.map((post) => (
          <PostCard key={post._id} post={post} />
        ))}
      </div>

      <div className="load-more-section">
        <button className="btn-secondary">Load More Stories</button>
        <p className="posts-count">
          Showing {posts.length} of {posts.length} posts
        </p>
      </div>
    </div>
  );
};

export default PostsList;
