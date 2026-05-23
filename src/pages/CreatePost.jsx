import { useState, useContext } from "react";
import { createPost } from "../api";
import { AuthContext } from "../context/AuthContext";

export default function CreatePost() {
  const { token } = useContext(AuthContext);

  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  async function handleCreate() {
    await createPost({ title, content }, token);
    alert("Post created");
  }

  return (
    <div className="max-w-2xl mx-auto space-y-4">

      <h1 className="text-2xl font-bold">Create Post</h1>

      <input
        className="w-full p-3 bg-white/5 border border-white/10 rounded"
        placeholder="Title"
        onChange={(e) => setTitle(e.target.value)}
      />

      <textarea
        className="w-full p-3 bg-white/5 border border-white/10 rounded h-40"
        placeholder="Content"
        onChange={(e) => setContent(e.target.value)}
      />

      <button
        onClick={handleCreate}
        className="bg-blue-500 px-4 py-2 rounded"
      >
        Publish
      </button>

    </div>
  );
}