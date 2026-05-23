import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getPost } from "../api";
import Comments from "../components/Comments";

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    getPost(id)
      .then(setPost)
      .catch(() => setError("Post not found"));
  }, [id]);

  if (error) {
    return <div className="text-red-400">{error}</div>;
  }

  if (!post) {
    return <div className="text-gray-400">Loading post...</div>;
  }

  return (
    <div className="space-y-6">

      <div className="bg-white/5 border border-white/10 p-6 rounded-xl">
        <h1 className="text-3xl font-bold">{post.title}</h1>
        <p className="text-gray-400 mt-2">
          by @{post.author?.username}
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 p-6 rounded-xl whitespace-pre-wrap">
        {post.content}
      </div>

      <Comments postId={id} />
    </div>
  );
}