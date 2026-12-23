import { useState, useEffect } from 'react'
import './App.css'

const STORAGE_KEY = 'todo-app-tasks'

export default function App() {
  const [tasks, setTasks] = useState([])
  const [input, setInput] = useState('')
  const [filter, setFilter] = useState('all')
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState('')

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) setTasks(JSON.parse(saved))
  }, [])

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = () => {
    const text = input.trim()
    if (!text) return
    setTasks(prev => [...prev, { id: Date.now(), text, completed: false }])
    setInput('')
  }

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const deleteTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const startEdit = (task) => {
    setEditingId(task.id)
    setEditText(task.text)
  }

  const saveEdit = (id) => {
    const text = editText.trim()
    if (!text) return
    setTasks(prev => prev.map(t => t.id === id ? { ...t, text } : t))
    setEditingId(null)
    setEditText('')
  }

  const cancelEdit = () => {
    setEditingId(null)
    setEditText('')
  }

  const filtered = tasks.filter(t => {
    if (filter === 'pending') return !t.completed
    if (filter === 'completed') return t.completed
    return true
  })

  const total = tasks.length
  const completed = tasks.filter(t => t.completed).length
  const pending = total - completed

  return (
    <div className="app">
      <div className="card">
        <h1>To-Do List</h1>
        <div className="input-row">
          <input
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && addTask()}
            placeholder="Add a new task..."
          />
          <button className="btn primary" onClick={addTask}>Add</button>
        </div>

        <div className="stats">
          <span>Total: {total}</span>
          <span>Completed: {completed}</span>
          <span>Pending: {pending}</span>
        </div>

        <div className="filters">
          {['all', 'pending', 'completed'].map(f => (
            <button
              key={f}
              className={`btn filter ${filter === f ? 'active' : ''}`}
              onClick={() => setFilter(f)}
            >
              {f.charAt(0).toUpperCase() + f.slice(1)}
            </button>
          ))}
        </div>

        {filtered.length === 0 ? (
          <p className="empty">No tasks here. Add one to get started!</p>
        ) : (
          <ul className="task-list">
            {filtered.map(task => (
              <li key={task.id} className={`task ${task.completed ? 'done' : ''}`}>
                {editingId === task.id ? (
                  <>
                    <input
                      className="edit-input"
                      value={editText}
                      onChange={e => setEditText(e.target.value)}
                      onKeyDown={e => {
                        if (e.key === 'Enter') saveEdit(task.id)
                        if (e.key === 'Escape') cancelEdit()
                      }}
                      autoFocus
                    />
                    <button className="btn small success" onClick={() => saveEdit(task.id)}>Save</button>
                    <button className="btn small" onClick={cancelEdit}>Cancel</button>
                  </>
                ) : (
                  <>
                    <input
                      type="checkbox"
                      checked={task.completed}
                      onChange={() => toggleTask(task.id)}
                    />
                    <span className="text">{task.text}</span>
                    <div className="actions">
                      <button className="btn small" onClick={() => startEdit(task)}>Edit</button>
                      <button className="btn small danger" onClick={() => deleteTask(task.id)}>Delete</button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
