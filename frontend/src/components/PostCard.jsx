import React from "react";
import "./PostCard.css";

export default function PostCard({ title, content, author, createdAt }) {
  return (
    <div className="post-card">
      <div className="post-header">
        <span className="post-author">@{author}</span>
        <span className="post-date">
          {new Date(createdAt).toLocaleDateString()}
        </span>
      </div>
      <h3 className="post-title">{title}</h3>
      <p className="post-content">{content}</p>
      <div className="post-actions">
        <button className="like-btn">❤️ Like</button>
        <button className="comment-btn">💬 Comment</button>
      </div>
    </div>
  );
}
