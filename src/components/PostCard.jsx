import { Link } from "react-router-dom";

export default function PostCard({ post }) {
  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-5 hover:bg-white/10 transition">

      <h2 className="text-xl font-semibold">
        {post.title}
      </h2>

      <p className="text-gray-400 mt-2 line-clamp-3">
        {post.content}
      </p>

      <div className="flex justify-between mt-4 text-sm text-gray-500">
        <span>{post.author?.username}</span>

        <Link to={`/post/${post.id}`} className="text-blue-400">
          Read →
        </Link>
      </div>

    </div>
  );
}