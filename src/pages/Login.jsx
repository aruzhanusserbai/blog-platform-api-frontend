import { useState, useContext } from "react";
import { login } from "../api";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Login() {
  const { setToken, setUser } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  async function handleLogin() {
    const res = await login({ username, password });

    if (res.token) {
      setToken(res.token);
      setUser(res.user);

      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      navigate("/");
    }
  }

  return (
    <div className="max-w-md mx-auto mt-10 space-y-4">

      <h1 className="text-2xl font-bold">Login</h1>

      <input
        className="w-full p-3 bg-white/5 border border-white/10 rounded"
        placeholder="Username"
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        type="password"
        className="w-full p-3 bg-white/5 border border-white/10 rounded"
        placeholder="Password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        onClick={handleLogin}
        className="w-full bg-blue-500 py-2 rounded"
      >
        Login
      </button>

    </div>
  );
}