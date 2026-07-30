import { useState, useEffect } from 'react'

// The order status pills cycle through when you tap them.
const STATUS_ORDER = ['idea', 'drafting', 'posted']

const PLATFORMS = ['Instagram', 'YouTube', 'TikTok', 'X', 'Blog', 'Other']

const STORAGE_KEY = 'content-log-entries'

function App() {
  // useState holds our list of entries in memory while the app is open.
  // Each entry looks like: { id, idea, platform, status, date }
  const [entries, setEntries] = useState([])

  // Form fields for adding a new entry.
  const [ideaText, setIdeaText] = useState('')
  const [platform, setPlatform] = useState(PLATFORMS[0])

  // ---------- READ ----------
  // useEffect with an empty [] dependency array runs ONCE, right after
  // the component first mounts. That's the perfect moment to load
  // whatever was saved last time, from localStorage.
  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) {
      setEntries(JSON.parse(saved))
    }
  }, [])

  // Anytime `entries` changes, save the new version back to localStorage.
  // This is what makes the data survive closing and reopening the app.
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries))
  }, [entries])

  // ---------- CREATE ----------
  function handleAddEntry(e) {
    e.preventDefault()
    if (!ideaText.trim()) return

    const newEntry = {
      id: crypto.randomUUID(),
      idea: ideaText.trim(),
      platform,
      status: 'idea',
      date: new Date().toISOString().slice(0, 10), // YYYY-MM-DD
    }

    // Spread the old entries into a new array, plus the new one.
    // We never mutate `entries` directly — always create a new array.
    setEntries([newEntry, ...entries])
    setIdeaText('')
  }

  // ---------- UPDATE ----------
  // Tapping a status pill advances it: idea -> drafting -> posted -> idea
  function cycleStatus(id) {
    setEntries(
      // .map() rebuilds the whole array, but only changes the one
      // entry whose id matches. Every other entry passes through untouched.
      entries.map((entry) => {
        if (entry.id !== id) return entry
        const currentIndex = STATUS_ORDER.indexOf(entry.status)
        const nextStatus = STATUS_ORDER[(currentIndex + 1) % STATUS_ORDER.length]
        return { ...entry, status: nextStatus }
      })
    )
  }

  // ---------- DELETE ----------
  function deleteEntry(id) {
    // .filter() keeps everything EXCEPT the entry we're deleting.
    setEntries(entries.filter((entry) => entry.id !== id))
  }

  return (
    <div className="page">
      <header className="page-header">
        <h1>Content Log</h1>
        <p className="subtitle">Track ideas from spark to posted.</p>
      </header>

      <form className="add-form" onSubmit={handleAddEntry}>
        <input
          type="text"
          placeholder="What's the idea?"
          value={ideaText}
          onChange={(e) => setIdeaText(e.target.value)}
        />
        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          {PLATFORMS.map((p) => (
            <option key={p} value={p}>
              {p}
            </option>
          ))}
        </select>
        <button type="submit">Add</button>
      </form>

      <ul className="entry-list">
        {entries.length === 0 && (
          <li className="empty-state">Nothing logged yet — add your first idea above.</li>
        )}
        {entries.map((entry) => (
          <li key={entry.id} className="entry-card">
            <div className="entry-main">
              <span className="entry-idea">{entry.idea}</span>
              <span className="entry-meta">
                {entry.platform} &middot; {entry.date}
              </span>
            </div>
            <div className="entry-actions">
              <button
                className={`status-pill status-${entry.status}`}
                onClick={() => cycleStatus(entry.id)}
              >
                {entry.status}
              </button>
              <button className="delete-btn" onClick={() => deleteEntry(entry.id)} aria-label="Delete entry">
                &times;
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App
