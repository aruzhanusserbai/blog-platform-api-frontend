import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Header() {
  const { token, setToken, user } = useContext(AuthContext);

  function logout() {
    setToken(null);
  }

  return (
    <header className="border-b border-white/10">
      <div className="max-w-5xl mx-auto flex justify-between p-4">

        <Link to="/" className="font-bold">
          BlogPlatform
        </Link>

        <nav className="flex gap-4 text-sm text-gray-300 items-center">

          {token ? (
            <>
              <Link to="/create">Create</Link>
              <Link to="/profile">
                @{user?.username}
              </Link>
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