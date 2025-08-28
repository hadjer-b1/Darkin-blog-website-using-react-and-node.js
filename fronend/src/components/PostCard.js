import React from "react";
import {
  Person,
  CalendarToday,
  Visibility,
  Favorite,
  ChatBubbleOutline,
} from "@mui/icons-material";

const PostCard = ({ post }) => {
  // Function to truncate content if too long
  const truncateContent = (content, maxLength = 150) => {
    if (content.length <= maxLength) return content;
    return content.substr(0, maxLength) + "...";
  };

  // Function to format date
  const formatDate = (dateString) => {
    const options = {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    };
    return new Date(dateString).toLocaleDateString("en-US", options);
  };

  return (
    <article className="post-card">
      <div className="post-header">
        <h3 className="post-title">{post.title}</h3>
        <div className="post-meta">
          <span className="post-author">
            <Person className="author-icon" sx={{ fontSize: 16 }} />
            By {post.author?.name || "Anonymous"}
          </span>
          <span className="post-date">
            <CalendarToday className="date-icon" sx={{ fontSize: 16 }} />
            {formatDate(post.createdAt || new Date())}
          </span>
        </div>
      </div>

      <div className="post-content">
        <p>{truncateContent(post.content)}</p>
      </div>

      <div className="post-footer">
        <div className="post-stats">
          <span className="stat-item">
            <Visibility className="stat-icon" sx={{ fontSize: 16 }} />
            {Math.floor(Math.random() * 100) + 1} views
          </span>
          <span className="stat-item">
            <Favorite className="stat-icon" sx={{ fontSize: 16 }} />
            {Math.floor(Math.random() * 20) + 1} likes
          </span>
          <span className="stat-item">
            <ChatBubbleOutline className="stat-icon" sx={{ fontSize: 16 }} />
            {Math.floor(Math.random() * 10) + 1} comments
          </span>
        </div>
        <button className="read-more-btn">Read More</button>
      </div>
    </article>
  );
};

export default PostCard;
