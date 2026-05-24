import { useEffect, useState } from "react";
import {
  getNotifications,
  deleteNotification,
} from "../api";

export default function Notifications() {
  const [notifications, setNotifications] = useState([]);

  const token = localStorage.getItem("token");

  useEffect(() => {
    loadNotifications();
  }, []);

  async function loadNotifications() {
    const data = await getNotifications(token);
    setNotifications(data);
  }

  async function handleDelete(id) {
    await deleteNotification(id, token);

    setNotifications((prev) =>
      prev.filter((n) => n.id !== id)
    );
  }

  return (
    <div className="max-w-3xl mx-auto mt-10">

      <div className="flex items-center justify-between mb-8">
        <h1 className="text-4xl font-bold">
          Notifications
        </h1>

        <span className="text-zinc-400">
          {notifications.length} total
        </span>
      </div>

      <div className="space-y-4">

        {notifications.length === 0 && (
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-8 text-center text-zinc-400">
            No notifications yet
          </div>
        )}

        {notifications.map((n) => (
          <div
            key={n.id}
            className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5"
          >

            <div className="flex justify-between items-start gap-5">

              <div>
                <p className="text-white text-lg">
                  <span className="font-semibold text-blue-400">
                    @{n.commenter_name}
                  </span>{" "}
                  commented on your post
                </p>

                <p className="text-zinc-300 mt-2">
                  "{n.post_title}"
                </p>

                <p className="text-zinc-500 text-sm mt-3">
                  {new Date(n.created_at).toLocaleString()}
                </p>
              </div>

              <button
                onClick={() => handleDelete(n.id)}
                className="text-red-400 hover:text-red-300 transition"
              >
                Delete
              </button>

            </div>

          </div>
        ))}

      </div>

    </div>
  );
}