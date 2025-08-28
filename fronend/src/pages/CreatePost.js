import React, { useState, useContext } from "react";
import { createPost } from "../api/postApi";
import AuthContext from "../context/AuthContext";

const CreatePost = () => {
  const { user } = useContext(AuthContext);
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!user) {
      setMessage("You must be logged in to create a post.");
      return;
    }

    try {
      const postData = { title, content };
      await createPost(postData, user.token);
      setMessage("Post created successfully!");
      setTitle("");
      setContent("");
    } catch (error) {
      setMessage(error.response?.data?.message || "Failed to create post");
    }
  };

  return (
    <div className="create-post-page">
      <div className="create-post-header">
        <h1>Create New Post</h1>
        <p className="create-post-subtitle">
          Share your thoughts with the world
        </p>
      </div>

      <div className="form-container create-post-form">
        {message && (
          <div
            className={`alert ${
              message.includes("successfully") ? "success" : "error"
            }`}
          >
            {message}
          </div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="title">Post Title</label>
            <input
              id="title"
              type="text"
              placeholder="Enter an engaging title for your post..."
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              maxLength={100}
            />
            <small className="char-count">{title.length}/100 characters</small>
          </div>

          <div className="form-group">
            <label htmlFor="content">Content</label>
            <textarea
              id="content"
              placeholder="Write your story here... Share your experiences, insights, or creative ideas."
              value={content}
              onChange={(e) => setContent(e.target.value)}
              rows={10}
              required
              maxLength={5000}
            />
            <small className="char-count">
              {content.length}/5000 characters
            </small>
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn-secondary"
              onClick={() => {
                setTitle("");
                setContent("");
                setMessage("");
              }}
            >
              Clear
            </button>
            <button
              type="submit"
              className="btn-primary"
              disabled={!title.trim() || !content.trim()}
            >
              Publish Post
            </button>
          </div>
        </form>

        <div className="writing-tips">
          <h3>Writing Tips</h3>
          <ul>
            <li>Start with a compelling headline that grabs attention</li>
            <li>Use clear and concise language</li>
            <li>Break up long paragraphs for better readability</li>
            <li>Include examples or stories to engage your readers</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default CreatePost;
