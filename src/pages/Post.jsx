import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getPost } from "../api";
import Comments from "../components/Comments";

export default function Post() {
  const { id } = useParams();
  const [post, setPost] = useState(null);
  const [error, setError] = useState("");
  const [showAuthWarning, setShowAuthWarning] = useState(false);

  const navigate = useNavigate();

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setShowAuthWarning(true);

      const timer = setTimeout(() => {
        navigate("/", { replace: true });
      }, 2000);

      return () => clearTimeout(timer);
    }
  }, [navigate]);

  useEffect(() => {
    getPost(id)
      .then(setPost)
      .catch(() => setError("Post not found"));
  }, [id]);

  if (error) {
    return <div className="text-red-400">{error}</div>;
  }

  if (showAuthWarning) {
    return (
      <div className="fixed inset-0 flex items-center justify-center bg-black/70 z-50">
        <div className="bg-[#111827] border border-white/10 p-6 rounded-xl shadow-xl text-center max-w-sm">
          <div className="text-xl mb-2">🔒 Access denied</div>
          <div className="text-gray-300 text-sm">
            You need to be logged in to read this post
          </div>
          <div className="text-gray-500 text-xs mt-3">
            Redirecting...
          </div>
        </div>
      </div>
    );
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