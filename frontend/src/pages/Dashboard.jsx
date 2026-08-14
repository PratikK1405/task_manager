import { useEffect, useState } from 'react'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import TaskForm from '../components/TaskForm'
import TaskList from '../components/TaskList'
import { getTasks, createTask, updateTask, deleteTask } from '../lib/api'

export default function Dashboard() {
  const [tasks, setTasks] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const { user } = useAuth()

  const fetchTasks = () => {
    getTasks()
      .then((data) => setTasks(data || []))
      .catch((err) =>
        setError(err?.response?.data?.detail || 'Failed to load tasks')
      )
      .finally(() => setLoading(false))
  }

  const handleAdd = async (task) => {
    try {
      const created = await createTask(task)
      setTasks([created, ...tasks])
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to create task')
    }
  }

  const handleUpdate = async (id, task) => {
    try {
      const updated = await updateTask(id, task)
      setTasks(tasks.map((t) => (t.id === id ? updated : t)))
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to update task')
    }
  }

  const handleDelete = async (id) => {
    try {
      await deleteTask(id)
      setTasks(tasks.filter((t) => t.id !== id))
    } catch (err) {
      setError(err?.response?.data?.detail || 'Failed to delete task')
    }
  }

  useEffect(() => {
    if (user) {
      fetchTasks()
    }
  }, [user])

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <div className="max-w-2xl mx-auto p-6">
        <TaskForm onAdd={handleAdd} />
        {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
        {loading ? (
          <p className="text-center text-gray-400 mt-10">Loading tasks...</p>
        ) : (
          <TaskList tasks={tasks} onUpdate={handleUpdate} onDelete={handleDelete} />
        )}
      </div>
    </div>
  )
}
