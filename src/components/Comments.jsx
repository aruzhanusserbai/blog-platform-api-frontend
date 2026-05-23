import { useEffect, useState } from "react";

const API = "http://localhost:8080";

export default function Comments({ postId }) {
  const [comments, setComments] = useState([]);
  const [text, setText] = useState("");

  useEffect(() => {
    fetch(`${API}/posts/${postId}/comments`)
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setComments(data);
        } else {
          setComments([]); 
        }
      });
  }, [postId]);

  async function addComment() {
    const token = localStorage.getItem("token");
  
    const res = await fetch(`${API}/posts/${postId}/comments`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: text }),
    });
  
    const data = await res.json();
  
    setComments((prev) => [...prev, data]);
    setText("");
  }

  return (
    <div className="space-y-4">

      <h2 className="text-lg font-semibold">Comments</h2>

      <div className="space-y-2">
        {comments.map((c) => (
          <div
            key={c.id}
            className="bg-white/5 border border-white/10 p-3 rounded"
          >
            <div className="text-sm text-gray-400">
              @{c.author?.username}
            </div>
            <div>{c.content}</div>
          </div>
        ))}
      </div>

      <div className="flex gap-2">
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          placeholder="Write comment..."
          className="flex-1 p-2 bg-white/5 border border-white/10 rounded"
        />
        <button
          onClick={addComment}
          className="bg-blue-500 px-4 rounded"
        >
          Send
        </button>
      </div>

    </div>
  );
}