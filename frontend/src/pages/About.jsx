import React from "react";

export default function About() {
  return (
    <div style={styles.container}>
      <h1>About Us</h1>
      <p>
        Welcome to MERN Blog! This is a simple blogging platform built with
        MongoDB, Express, React, and Node.js. You can create posts, view
        posts from others, and interact with the community. Our goal is to
        provide a clean and modern experience for sharing your thoughts.
      </p>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "800px",
    margin: "50px auto",
    padding: "20px",
    backgroundColor: "#ec95deff",
    borderRadius: "8px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "Inter, sans-serif",
    lineHeight: "1.6",
  },
};
