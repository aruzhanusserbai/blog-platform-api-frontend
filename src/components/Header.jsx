import { Link } from "react-router-dom";
import { useContext, useEffect, useRef, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

async function markAsRead(id, token) {
  return fetch(`http://localhost:8081/notifications/${id}/read`, {
    method: "PATCH",
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
}

export default function Header() {
  const { token, setToken, user } = useContext(AuthContext);

  const [notifications, setNotifications] = useState([]);
  const [open, setOpen] = useState(false);

  const dropdownRef = useRef(null);
  const navigate = useNavigate();

  function logout() {
  localStorage.removeItem("token");
  localStorage.removeItem("user");

  setToken(null);

  navigate("/", { replace: true });
}

  useEffect(() => {
    async function load() {
      if (!token) return;

      const res = await fetch(
        "http://localhost:8081/notifications/unread",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      const data = await res.json();
      setNotifications(data);
    }

    load();
  }, [token]);

  useEffect(() => {
    function handleClickOutside(e) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target)
      ) {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  async function handleRead(n) {
    const token = localStorage.getItem("token");

    await markAsRead(n.id, token);

    setNotifications((prev) =>
      prev.filter((x) => x.id !== n.id)
    );
  }

  return (
    <header className="border-b border-white/10 bg-[#030712] sticky top-0 z-50">
      <div className="max-w-5xl mx-auto flex justify-between items-center p-4">

        <Link to="/" className="font-bold text-xl">
          BlogPlatform
        </Link>

        <nav className="flex gap-5 text-sm text-gray-300 items-center">

          {token ? (
            <>
              <Link to="/create">Create</Link>

              <Link to="/profile">
                @{user?.username}
              </Link>

              <div className="relative" ref={dropdownRef}>

                <button
                  onClick={() => setOpen(!open)}
                  className="text-xl relative"
                >
                  🔔

                  {notifications.length > 0 && (
                    <span className="absolute -top-1 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                      {notifications.length}
                    </span>
                  )}
                </button>

                {open && (
                  <div className="absolute right-0 mt-2 w-80 bg-[#111827] border border-white/10 rounded-xl shadow-lg z-50">

                    <div className="p-3 border-b border-white/10 font-semibold">
                      Notifications
                    </div>

                    <div className="max-h-80 overflow-y-auto">

                      {notifications.length === 0 ? (
                        <div className="p-3 text-gray-400 text-sm">
                          No notifications
                        </div>
                      ) : (
                        notifications.map((n) => (
                          <div
                            key={n.id}
                            onClick={() => handleRead(n)}
                            className="p-3 border-b border-white/10 text-sm cursor-pointer hover:bg-white/5"
                          >
                            <p>
                              <span className="text-blue-400">
                                {n.commenter_name}
                              </span>{" "}
                              commented on your post
                            </p>

                            <p className="text-gray-400 text-xs mt-1">
                              {n.post_title}
                            </p>
                            <p className="text-gray-200 mt-1">
                              💬 {n.comment_text}
                            </p>
                          </div>
                        ))
                      )}

                    </div>
                  </div>
                )}

              </div>

              <button onClick={logout} className="text-red-400">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login">Login</Link>
              <Link to="/register">Register</Link>
            </>
          )}

        </nav>
      </div>
    </header>
  );
}