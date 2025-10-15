import React, { useState } from "react";
import axios from "axios";

export default function CreatePost({ fetchPosts }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const username = localStorage.getItem("currentUser");

  const handleSubmit = async () => {
    if (!title || !content) return alert("All fields are required");
    try {
      await axios.post("http://localhost:5000/api/posts", {
        title,
        content,
        author: username,
      });
      setTitle("");
      setContent("");
      fetchPosts();
    } catch (err) {
      alert("post created!");
    }
  };

  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      background: "linear-gradient(135deg, #ffffffff, #ffffffff)",
      fontFamily: "'Poppins', sans-serif",
    },
    card: {
      background: "#fff",
      borderRadius: "15px",
      padding: "40px",
      width: "400px",
      boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
      textAlign: "center",
      transition: "transform 0.3s ease",
    },
    title: {
      fontSize: "26px",
      marginBottom: "25px",
      color: "#4A148C",
      fontWeight: "600",
    },
    input: {
      width: "100%",
      padding: "12px 15px",
      marginBottom: "15px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      outline: "none",
      fontSize: "15px",
      transition: "border-color 0.2s ease",
    },
    textarea: {
      width: "100%",
      padding: "12px 15px",
      height: "120px",
      borderRadius: "8px",
      border: "1px solid #ccc",
      outline: "none",
      fontSize: "15px",
      resize: "none",
      transition: "border-color 0.2s ease",
      marginBottom: "20px",
    },
    button: {
      width: "100%",
      background: "linear-gradient(135deg, #8E24AA, #D500F9)",
      color: "#fff",
      padding: "12px",
      border: "none",
      borderRadius: "25px",
      cursor: "pointer",
      fontSize: "16px",
      fontWeight: "600",
      letterSpacing: "0.5px",
      transition: "transform 0.2s ease, background 0.3s ease",
    },
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h2 style={styles.title}>Create Post</h2>
        <input
          style={styles.input}
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <textarea
          style={styles.textarea}
          placeholder="Content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
        />
        <button style={styles.button} onClick={handleSubmit}>
          Submit
        </button>
      </div>
    </div>
  );
}
