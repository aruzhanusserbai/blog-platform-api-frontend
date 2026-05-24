import { useState, useContext, useEffect } from "react";
import { createPost } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function CreatePost() {
  const { token } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [allTags, setAllTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch("http://localhost:8080/tags")
      .then((res) => res.json())
      .then((data) => setAllTags(data));
  }, []);

  function toggleTag(tagName) {
    if (selectedTags.includes(tagName)) {
      setSelectedTags(selectedTags.filter((t) => t !== tagName));
    } else {
      setSelectedTags([...selectedTags, tagName]);
    }
  }

  async function handleCreate() {
    setError("");

    // 🔥 FRONT VALIDATION (важно)
    if (!title.trim() || !content.trim()) {
      setError("Title and content cannot be empty");
      return;
    }

    setLoading(true);

    try {
      const res = await createPost(
        {
          title,
          content,
          tags: selectedTags,
        },
        token
      );

      if (!res || res.error) {
        setError(res?.error || "Failed to create post");
        return;
      }

      setTitle("");
      setContent("");
      setSelectedTags([]);

    } catch (err) {
      setError("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-white">Create Post</h1>
        <p className="text-gray-400 mt-2">
          Share your thoughts with the community
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">

        {/* ERROR */}
        {error && (
          <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm px-4 py-3 rounded-xl">
            {error}
          </div>
        )}

        {/* TITLE */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Title</label>
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title..."
            className="w-full p-4 bg-black/30 border border-white/10 rounded-xl text-white"
          />
        </div>

        {/* CONTENT */}
        <div>
          <label className="block text-sm text-gray-400 mb-2">Content</label>
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post..."
            className="w-full p-4 h-64 bg-black/30 border border-white/10 rounded-xl text-white resize-none"
          />
        </div>

        {/* TAGS */}
        <div className="space-y-3">
          <label className="text-sm text-gray-400">Select Tags</label>

          <div className="bg-black/20 border border-white/10 rounded-2xl p-4">
            <div className="flex flex-wrap gap-3">
              {allTags.map((tag) => {
                const active = selectedTags.includes(tag.name);

                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => toggleTag(tag.name)}
                    className={`px-4 py-2 rounded-full border text-sm transition
                      ${
                        active
                          ? "bg-indigo-600 border-indigo-500 text-white"
                          : "bg-white/5 border-white/10 text-gray-300"
                      }`}
                  >
                    #{tag.name}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* BUTTON */}
        <button
          onClick={handleCreate}
          disabled={loading}
          className="w-full bg-indigo-600 hover:bg-indigo-500 py-4 rounded-xl font-semibold text-white disabled:opacity-50"
        >
          {loading ? "Publishing..." : "Publish Post"}
        </button>

      </div>
    </div>
  );
}