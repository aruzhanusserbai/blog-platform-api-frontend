import { Link } from "react-router-dom";

export default function PostCard({ post, onDelete }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const isOwner = user?.id === post.author?.id;

  async function handleDelete() {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:8080/posts/${post.id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      onDelete(post.id);
    } else {
      alert("Delete failed");
    }
  }

  return (
    <div className="bg-white/5 border border-white/10 rounded-xl p-5">

      {/* 🔥 TAGS */}
      {post.tags?.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-3">
          {post.tags.map((tag) => (
            <span
              key={tag.id || tag.name}
              className="text-xs px-2 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30"
            >
              #{tag.name}
            </span>
          ))}
        </div>
      )}

      {/* TITLE */}
      <h2 className="text-xl font-semibold">{post.title}</h2>

      {/* CONTENT */}
      <p className="text-gray-400 mt-2 line-clamp-3">
        {post.content}
      </p>

      {/* FOOTER */}
      <div className="flex justify-between mt-4 text-sm text-gray-500">

        <span>@{post.author?.username}</span>

        <div className="flex gap-3 items-center">

          <Link to={`/posts/${post.id}`} className="text-blue-400">
            Read →
          </Link>

          {isOwner && (
            <>
              <Link
                to={`/edit/${post.id}`}
                className="text-yellow-400"
              >
                Edit
              </Link>

              <button
                onClick={handleDelete}
                className="text-red-400"
              >
                Delete
              </button>
            </>
          )}

        </div>
      </div>

    </div>
  );
}