import { useEffect, useState } from "react";
import { getPosts } from "../api";
import PostCard from "../components/PostCard";

export default function Home() {
  const [posts, setPosts] = useState([]);
  const handleDelete = (id) => {
    setPosts((prev) => prev.filter((p) => p.id !== id));
  };

  useEffect(() => {
    getPosts().then(setPosts);
  }, []);

  return (
    <div>
      <h1 className="text-2xl font-bold mb-6">
        Latest Posts
      </h1>

      <div className="grid gap-4">
      {posts.map((p) => (
          <PostCard
            key={p.id}
            post={p}
            onDelete={handleDelete}
          />
        ))}
      </div>
    </div>
  );
}