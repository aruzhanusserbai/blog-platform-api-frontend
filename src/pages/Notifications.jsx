import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import axios from 'axios'

export default function Notifications() {
  const [notifications, setNotifications] = useState([])
  const [loading, setLoading] = useState(true)
  const { user, token } = useAuth()
  const navigate = useNavigate()

  if (!user) {
    navigate('/login')
    return null
  }

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const res = await axios.get('/notifications', {
          headers: { Authorization: `Bearer ${token}` }
        })
        setNotifications(res.data)
      } catch (err) {
        console.error('Ошибка загрузки уведомлений', err)
      } finally {
        setLoading(false)
      }
    }
    fetchNotifications()
  }, [])

  if (loading) return (
    <div className="flex justify-center items-center min-h-screen">
      <p className="text-gray-400 animate-pulse">Загрузка...</p>
    </div>
  )

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <button
        onClick={() => navigate('/')}
        className="text-gray-400 hover:text-white text-sm mb-8 flex items-center gap-2 transition"
      >
        ← Назад
      </button>

      <h2 className="text-3xl font-bold text-white mb-8">🔔 Уведомления</h2>

      {notifications.length === 0 && (
        <div className="bg-gray-900 border border-gray-800 rounded-2xl p-12 text-center">
          <p className="text-gray-500">Уведомлений пока нет</p>
        </div>
      )}

      <div className="space-y-4">
        {notifications.map((n) => (
          <div
            key={n.id}
            className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-indigo-500 transition"
          >
            <p className="text-gray-300">
              <span className="text-indigo-400 font-medium">{n.commenter_name}</span>
              {' '}прокомментировал ваш пост{' '}
              <span className="text-white font-medium">"{n.post_title}"</span>
            </p>
            <p className="text-gray-600 text-xs mt-2">
              {new Date(n.created_at).toLocaleString()}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}