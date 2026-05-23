import { useState } from "react";

export default function Comments() {
  const [text, setText] = useState("");
  const [comments, setComments] = useState([]);

  function addComment() {
    if (!text) return;

    setComments([
      ...comments,
      { id: Date.now(), text }
    ]);

    setText("");
  }

  return (
    <div className="space-y-4">

      <h2 className="text-xl font-bold">
        Comments
      </h2>

      <div className="flex gap-2">
        <input
          className="flex-1 p-2 bg-white/5 border border-white/10 rounded"
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write comment..."
        />

        <button
          onClick={addComment}
          className="bg-blue-500 px-4 rounded"
        >
          Send
        </button>
      </div>

      <div className="space-y-2">
        {comments.map((c) => (
          <div
            key={c.id}
            className="bg-white/5 border border-white/10 p-3 rounded"
          >
            {c.text}
          </div>
        ))}
      </div>

    </div>
  );
}