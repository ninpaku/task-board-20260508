import { useState, useEffect } from 'react'
import './App.css'

const STORAGE_KEY = 'task-board:tasks'

function loadTasks() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export default function App() {
  const [tasks, setTasks] = useState(loadTasks)
  const [inputText, setInputText] = useState('')

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  function handleAdd() {
    const text = inputText.trim()
    if (!text) return
    setTasks(prev => [
      ...prev,
      { id: crypto.randomUUID(), text, completed: false },
    ])
    setInputText('')
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter') handleAdd()
  }

  function handleToggle(id) {
    setTasks(prev =>
      prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t))
    )
  }

  function handleDelete(id) {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const remaining = tasks.filter(t => !t.completed).length

  return (
    <main className="board">
      <h1 className="board__title">タスクボード</h1>

      <div className="board__input-row">
        <input
          className="board__input"
          type="text"
          placeholder="タスクを入力..."
          value={inputText}
          onChange={e => setInputText(e.target.value)}
          onKeyDown={handleKeyDown}
        />
        <button className="board__add-btn" onClick={handleAdd}>
          追加
        </button>
      </div>

      <p className="board__counter">
        {remaining} / {tasks.length} 件未完了
      </p>

      <ul className="task-list">
        {tasks.map(task => (
          <li
            key={task.id}
            className={`task-item${task.completed ? ' task-item--done' : ''}`}
          >
            <input
              className="task-item__checkbox"
              type="checkbox"
              checked={task.completed}
              onChange={() => handleToggle(task.id)}
            />
            <span className="task-item__text">{task.text}</span>
            <button
              className="task-item__delete-btn"
              onClick={() => handleDelete(task.id)}
              aria-label="削除"
            >
              ✕
            </button>
          </li>
        ))}
      </ul>

      {tasks.length === 0 && (
        <p className="board__empty">タスクがありません</p>
      )}
    </main>
  )
}
