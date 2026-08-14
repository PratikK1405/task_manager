import { useAuth } from '../context/AuthContext'
import { useNavigate } from 'react-router-dom'
import { CheckSquare, LogOut } from 'lucide-react'

export default function Navbar() {
  const { user, signOut } = useAuth()
  const navigate = useNavigate()

  const handleLogout = async () => {
    await signOut()
    navigate('/login')
  }

  return (
    <nav className="bg-white shadow-md px-6 py-4 flex justify-between items-center">
      <div className="flex items-center gap-2 text-xl font-bold text-indigo-600">
        <CheckSquare /> TaskFlow
      </div>
      {user && (
        <div className="flex items-center gap-4">
          <span className="text-gray-600 text-sm">{user.email}</span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 text-red-500 hover:text-red-700 transition"
          >
            <LogOut size={18} /> Logout
          </button>
        </div>
      )}
    </nav>
  )
}