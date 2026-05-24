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

  async function deleteComment(id) {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API}/comments/${id}`, {
      method: "DELETE",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    if (res.ok) {
      setComments((prev) => prev.filter((c) => c.id !== id));
    }
  }

  async function updateComment(id, newText) {
    const token = localStorage.getItem("token");

    const res = await fetch(`${API}/comments/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ content: newText }),
    });

    if (res.ok) {
      const updated = await res.json();

      setComments((prev) =>
        prev.map((c) => (c.id === id ? updated : c))
      );
    }
  }

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-semibold">Comments</h2>

      <div className="space-y-2">
        {comments.map((c) => (
          <CommentItem
            key={c.id}
            comment={c}
            onDelete={deleteComment}
            onUpdate={updateComment}
          />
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

/* 👇 ВАЖНО: ЭТО СНИЗУ ФАЙЛА, НЕ В RETURN */

function CommentItem({ comment, onDelete, onUpdate }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const isOwner = user?.id === comment.author?.id;

  const [isEditing, setIsEditing] = useState(false);
  const [text, setText] = useState(comment.content);

  return (
    <div className="bg-white/5 border border-white/10 p-3 rounded">
      <div className="text-sm text-gray-400">
        @{comment.author?.username}
      </div>

      {!isEditing ? (
        <div>{comment.content}</div>
      ) : (
        <input
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full mt-2 p-2 bg-black/20 border border-white/10 rounded"
        />
      )}

      {isOwner && (
        <div className="flex gap-3 mt-2 text-sm">
          {!isEditing ? (
            <button
              onClick={() => setIsEditing(true)}
              className="text-yellow-400"
            >
              Edit
            </button>
          ) : (
            <button
              onClick={() => {
                onUpdate(comment.id, text);
                setIsEditing(false);
              }}
              className="text-green-400"
            >
              Save
            </button>
          )}

          <button
            onClick={() => onDelete(comment.id)}
            className="text-red-400"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
}