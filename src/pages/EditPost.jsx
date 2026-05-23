import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import api from '../api/index'

export default function EditPost() {
  const { id } = useParams()
  const { user } = useAuth()
  const navigate = useNavigate()
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [error, setError] = useState('')

  if (!user) {
    navigate('/login')
    return null
  }

  useEffect(() => {
    const fetchPost = async () => {
      try {
        const res = await api.get(`/post/${id}`)
        setTitle(res.data.title)
        setContent(res.data.content)
      } catch (err) {
        console.error('Ошибка загрузки поста', err)
      }
    }
    fetchPost()
  }, [id])

  const handleSubmit = async (e) => {
    e.preventDefault()
    try {
      await api.patch(`/posts/${id}`, { title, content })
      navigate(`/post/${id}`)
    } catch (err) {
      setError('Ошибка обновления поста')
    }
  }

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate(`/post/${id}`)}
        className="text-gray-400 hover:text-white text-sm mb-8 flex items-center gap-2 transition"
      >
        ← Назад
      </button>

      <h2 className="text-3xl font-bold text-white mb-8">Редактировать пост</h2>

      {error && (
        <div className="bg-red-900/30 border border-red-800 text-red-400 text-sm px-4 py-3 rounded-xl mb-6">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <label className="text-gray-400 text-sm mb-1 block">Заголовок</label>
          <input
            type="text"
            placeholder="Введите заголовок..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition text-lg"
          />
        </div>

        <div>
          <label className="text-gray-400 text-sm mb-1 block">Содержание</label>
          <textarea
            placeholder="Напишите что-нибудь интересное..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={12}
            className="w-full bg-gray-900 border border-gray-800 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-indigo-500 transition resize-none"
          />
        </div>

        <button
          type="submit"
          className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-full font-medium transition"
        >
          Сохранить
        </button>
      </form>
    </div>
  )
}