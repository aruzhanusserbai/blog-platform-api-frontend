import { useEffect, useState, useContext } from "react";
import { getPosts } from "../api";
import { AuthContext } from "../context/AuthContext";
import PostCard from "../components/PostCard";

export default function Profile() {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    getPosts().then((data) => {
      if (!user) return;
      const filtered = data.filter(
        (p) => p.author?.username === user.username
      );
      setPosts(filtered);
    });
  }, [user]);

  return (
    <div className="space-y-6">

      <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
        <h1 className="text-2xl font-bold">
          @{user?.username}
        </h1>
        <p className="text-gray-400 mt-1">
          My posts
        </p>
      </div>

      <div className="grid gap-4">
        {posts.map((p) => (
          <PostCard key={p.id} post={p} />
        ))}
      </div>

    </div>
  );
}