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
    loadPost();
    loadTags();
  }, []);

  async function loadPost() {
    const res = await fetch(`http://localhost:8080/posts/${id}`);
    const data = await res.json();

    setTitle(data.title || "");
    setContent(data.content || "");

    if (data.tags) {
      setSelectedTags(data.tags.map((t) => t.id));
    }
  }

  async function loadTags() {
    const res = await fetch("http://localhost:8080/tags");
    const data = await res.json();

    console.log("TAGS:", data);

    setAllTags(data);
  }

  function toggleTag(tagId) {
    if (selectedTags.includes(tagId)) {
      setSelectedTags(selectedTags.filter((id) => id !== tagId));
    } else {
      setSelectedTags([...selectedTags, tagId]);
    }
  }

  async function handleUpdate() {
    const token = localStorage.getItem("token");

    const selectedTagNames = allTags
      .filter((tag) => selectedTags.includes(tag.id))
      .map((tag) => tag.name);

    const res = await fetch(`http://localhost:8080/posts/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        title,
        content,
        tags: selectedTagNames,
      }),
    });

    if (res.ok) {
      navigate(`/posts/${id}`);
    } else {
      alert("Update failed");
    }
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">

      <div className="bg-zinc-900 border border-zinc-800 rounded-3xl p-8">

        <h1 className="text-4xl font-bold mb-8">
          Edit Post
        </h1>

        <div className="space-y-6">

          <div>
            <p className="text-sm text-zinc-400 mb-2">
              Title
            </p>

            <input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Post title..."
              className="w-full bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-white outline-none focus:border-yellow-500 transition"
            />
          </div>

          <div>
            <p className="text-sm text-zinc-400 mb-2">
              Content
            </p>

            <textarea
              value={content}
              onChange={(e) => setContent(e.target.value)}
              placeholder="Write something..."
              className="w-full h-64 bg-zinc-950 border border-zinc-800 rounded-2xl px-5 py-4 text-white outline-none focus:border-yellow-500 transition resize-none"
            />
          </div>

          <div>
            <p className="text-sm text-zinc-400 mb-3">
              Tags
            </p>

            <div className="flex flex-wrap gap-3">

              {allTags.map((tag) => {
                const active = selectedTags.includes(tag.id);

                return (
                  <button
                    key={tag.id}
                    onClick={() => toggleTag(tag.id)}
                    type="button"
                    className={`px-4 py-2 rounded-full border transition ${
                      active
                        ? "bg-yellow-500 text-black border-yellow-500"
                        : "bg-zinc-950 text-zinc-300 border-zinc-700 hover:border-zinc-500"
                    }`}
                  >
                    #{tag.name}
                  </button>
                );
              })}

            </div>
          </div>

          <button
            onClick={handleUpdate}
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-semibold py-4 rounded-2xl transition"
          >
            Save Changes
          </button>

        </div>

      </div>

    </div>
  );
}