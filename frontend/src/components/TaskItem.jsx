import { useState } from 'react'
import { Trash2, Edit2, Check, X } from 'lucide-react'

export default function TaskItem({ task, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false)
  const [title, setTitle] = useState(task.title)
  const [description, setDescription] = useState(task.description || '')

  const handleToggle = () => {
    onUpdate(task.id, { completed: !task.completed })
  }

  const handleSaveEdit = () => {
    onUpdate(task.id, { title, description })
    setIsEditing(false)
  }

  return (
    <div className={`bg-white p-4 rounded-xl shadow-sm border-l-4 mb-3 transition ${
      task.completed ? 'border-green-500 opacity-70' : 'border-indigo-500'
    }`}>
      {isEditing ? (
        <div className="flex flex-col gap-2">
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="border rounded-lg px-3 py-1"
          />
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="border rounded-lg px-3 py-1"
            rows="2"
          />
          <div className="flex gap-2">
            <button onClick={handleSaveEdit} className="text-green-600 flex items-center gap-1">
              <Check size={16} /> Save
            </button>
            <button onClick={() => setIsEditing(false)} className="text-gray-500 flex items-center gap-1">
              <X size={16} /> Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex justify-between items-start">
          <div className="flex gap-3">
            <input
              type="checkbox"
              checked={task.completed}
              onChange={handleToggle}
              className="mt-1 w-5 h-5 accent-indigo-600 cursor-pointer"
            />
            <div>
              <h3 className={`font-medium text-gray-800 ${task.completed ? 'line-through' : ''}`}>
                {task.title}
              </h3>
              {task.description && (
                <p className="text-gray-500 text-sm mt-1">{task.description}</p>
              )}
            </div>
          </div>
          <div className="flex gap-3">
            <button onClick={() => setIsEditing(true)} className="text-blue-500 hover:text-blue-700">
              <Edit2 size={18} />
            </button>
            <button onClick={() => onDelete(task.id)} className="text-red-500 hover:text-red-700">
              <Trash2 size={18} />
            </button>
          </div>
        </div>
      )}
    </div>
  )
}