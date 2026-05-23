import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";

export default function EditPost() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [allTags, setAllTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);

  useEffect(() => {
    async function load() {
      const postRes = await fetch(`http://localhost:8080/posts/${id}`);
      const post = await postRes.json();

      setTitle(post.title || "");
      setContent(post.content || "");

      setSelectedTags(post.tags?.map((t) => t.name) || []);

      const tagRes = await fetch("http://localhost:8080/tags");
      const tags = await tagRes.json();
      setAllTags(tags);
    }

    load();
  }, [id]);

  function toggleTag(tagName) {
    setSelectedTags((prev) =>
      prev.includes(tagName)
        ? prev.filter((t) => t !== tagName)
        : [...prev, tagName]
    );
  }

  async function handleUpdate() {
    const token = localStorage.getItem("token");

    const res = await fetch(`http://localhost:8080/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        content,
        tags: selectedTags,
      }),
    });

    if (res.ok) {
      navigate(`/posts/${id}`);
    } else {
      alert("Update failed");
    }
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">

      <h1 className="text-3xl font-bold">Edit Post</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full p-3 rounded bg-white/5 border"
      />

      <textarea
        value={content}
        onChange={(e) => setContent(e.target.value)}
        className="w-full p-3 rounded bg-white/5 border h-40"
      />

      <div className="space-y-2">
        <h3 className="text-gray-300">Tags</h3>

        <div className="flex flex-wrap gap-2">
          {allTags.map((tag) => (
            <button
              key={tag.id}
              onClick={() => toggleTag(tag.name)}
              className={`px-3 py-1 rounded border ${
                selectedTags.includes(tag.name)
                  ? "bg-blue-500 text-white"
                  : "bg-transparent text-gray-300"
              }`}
            >
              #{tag.name}
            </button>
          ))}
        </div>
      </div>

      <button
        onClick={handleUpdate}
        className="bg-yellow-500 px-4 py-2 rounded"
      >
        Save
      </button>
    </div>
  );
}