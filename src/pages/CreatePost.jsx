import { useState, useContext, useEffect } from "react";
import { createPost } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function CreatePost() {
  const { token } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const [allTags, setAllTags] = useState([]);
  const [selectedTags, setSelectedTags] = useState([]);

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
    const res = await createPost(
      {
        title,
        content,
        tags: selectedTags,
      },
      token
    );

    console.log(res);

    alert("Post created");

    setTitle("");
    setContent("");
    setSelectedTags([]);
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">

      <div>
        <h1 className="text-3xl font-bold text-white">
          Create Post
        </h1>

        <p className="text-gray-400 mt-2">
          Share your thoughts with the community
        </p>
      </div>

      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 space-y-5">

        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Title
          </label>

          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title..."
            className="w-full p-4 bg-black/30 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition"
          />
        </div>

        <div>
          <label className="block text-sm text-gray-400 mb-2">
            Content
          </label>

          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Write your post..."
            className="w-full p-4 h-64 bg-black/30 border border-white/10 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500 transition resize-none"
          />
        </div>

        <div className="space-y-3">

          <label className="text-sm text-gray-400">
            Select Tags
          </label>

          <div className="bg-black/20 border border-white/10 rounded-2xl p-4">

            <div className="flex flex-wrap gap-3">

              {allTags.map((tag) => {
                const active = selectedTags.includes(tag.name);

                return (
                  <button
                    key={tag.id}
                    type="button"
                    onClick={() => toggleTag(tag.name)}
                    className={`px-4 py-2 rounded-full border transition text-sm
                      ${
                        active
                          ? "bg-indigo-600 border-indigo-500 text-white"
                          : "bg-white/5 border-white/10 text-gray-300 hover:border-indigo-400"
                      }
                    `}
                  >
                    #{tag.name}
                  </button>
                );
              })}

            </div>

          </div>

        </div>

        <button
          onClick={handleCreate}
          className="w-full bg-indigo-600 hover:bg-indigo-500 py-4 rounded-xl font-semibold text-white transition"
        >
          Publish Post
        </button>

      </div>

    </div>
  );
}