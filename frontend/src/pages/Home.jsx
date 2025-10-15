import React, { useEffect, useState } from "react";
import axios from "axios";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5000/api/posts")
      .then((res) => setPosts(res.data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center" }}>🔥 Latest Posts</h1>
      {posts.length > 0 ? (
        posts.map((p) => (
          <PostCard
            key={p._id}
            title={p.title}
            content={p.content}
            author={p.author}
            createdAt={p.createdAt}
          />
        ))
      ) : (
        <p style={{ textAlign: "center", color: "#eeeeeeff" }}>
          No posts yet — be the first to create one!
        </p>
      )}
    </div>
  );
}

