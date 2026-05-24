import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { register } from "../api";

export default function Register() {
  const [username, setUsername] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  const navigate = useNavigate()

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const res = await register({
        username,
        email,
        password,
      });

      // если бэк вернул ошибку в body
      if (!res || res.error) {
        setError(res?.error || "Registration failed");
        return;
      }

      console.log(res);
      navigate('/login');

    } catch (err) {
      console.log(err);

      // более понятная ошибка для UI
      setError("Server error. Try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8 w-full max-w-md">
        <h2 className="text-2xl font-bold text-white mb-2">Создать аккаунт</h2>
        <p className="text-gray-400 text-sm mb-8">Присоединяйтесь к платформе</p>

        {error && (
          <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm px-4 py-3 rounded-xl mb-6">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="text-gray-400 text-sm mb-1 block">Username</label>
            <input
              type="text"
              placeholder="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-1 block">Email</label>
            <input
              type="email"
              placeholder="email@example.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <div>
            <label className="text-gray-400 text-sm mb-1 block">Пароль</label>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full bg-gray-950 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white py-3 rounded-xl font-medium transition mt-2 disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Зарегистрироваться"}
          </button>

        </form>

        <p className="text-gray-500 text-sm text-center mt-6">
          Уже есть аккаунт?{' '}
          <span
            onClick={() => navigate('/login')}
            className="text-indigo-400 hover:text-indigo-300 cursor-pointer transition"
          >
            Войти
          </span>
        </p>

      </div>
    </div>
  )
}