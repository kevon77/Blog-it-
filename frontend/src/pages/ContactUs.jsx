import React from "react";

export default function Contact() {
  return (
    <div style={styles.container}>
      <h1>Contact Me</h1>
      <p>Connect with me on social media:</p>
      <div style={styles.links}>
        <a
          href="https://x.com/Raphael819376"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          X
        </a>
        <a
          href="https://www.linkedin.com/in/raphael-kevon-7a2418324/"
          target="_blank"
          rel="noopener noreferrer"
          style={styles.link}
        >
          LinkedIn
        </a>
      </div>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    boxShadow: "0px 4px 10px rgba(0,0,0,0.1)",
    fontFamily: "Inter, sans-serif",
    textAlign: "center",
  },
  links: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    marginTop: "20px",
  },
  link: {
    padding: "10px 20px",
    backgroundColor: "#99188eff",
    color: "#fff",
    textDecoration: "none",
    borderRadius: "5px",
    fontWeight: 500,
  },
};
