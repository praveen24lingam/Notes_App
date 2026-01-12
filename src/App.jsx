import { useEffect, useState } from 'react'
import Header from './components/Header.jsx'
import Toolbar from './components/Toolbar.jsx'
import NotesList from './components/NotesList.jsx'
import AddEditNoteForm from './components/AddEditNoteForm.jsx'

const App = () => {
  const [notes, setNotes] = useState(() => {
    const saved = localStorage.getItem('notes')
    return saved ? JSON.parse(saved) : []
  })

  const [editingNote, setEditingNote] = useState(null)
  const [showForm, setShowForm] = useState(false)
  const [search, setSearch] = useState('')
  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem('darkMode')) || false
  )
  const [sort, setSort] = useState('newest')

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes))
  }, [notes])

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode))
  }, [darkMode])

  const addNote = (note) => {
    setNotes([{ ...note, id: Date.now(), pinned: false }, ...notes])
  }

  const updateNote = (updated) => {
    setNotes(notes.map(n => n.id === updated.id ? updated : n))
  }

  const deleteNote = (id) => {
    if (confirm('Delete this note?')) {
      setNotes(notes.filter(n => n.id !== id))
    }
  }

  const togglePin = (id) => {
    setNotes(notes.map(n =>
      n.id === id ? { ...n, pinned: !n.pinned } : n
    ))
  }

  const filtered = notes.filter(n =>
    n.title.toLowerCase().includes(search.toLowerCase()) ||
    n.content.toLowerCase().includes(search.toLowerCase())
  )

  const sorted = [...filtered].sort((a, b) => {
    if (a.pinned && !b.pinned) return -1
    if (!a.pinned && b.pinned) return 1
    return sort === 'newest' ? b.id - a.id : a.id - b.id
  })

  return (
    <div className={darkMode ? 'dark' : ''}>
      <div className="app-shell">
        <Header
          totalNotes={notes.length}
          pinnedNotes={notes.filter(n => n.pinned).length}
        />
        <Toolbar
          onAdd={() => { setShowForm(true); setEditingNote(null) }}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          search={search}
          setSearch={setSearch}
          sort={sort}
          setSort={setSort}
        />

        {showForm && (
          <AddEditNoteForm
            editingNote={editingNote}
            onCancel={() => setShowForm(false)}
            onSave={(note) => {
              editingNote ? updateNote(note) : addNote(note)
              setShowForm(false)
            }}
          />
        )}

        <NotesList
          notes={sorted}
          onAdd={() => { setShowForm(true); setEditingNote(null) }}
          onEdit={(note) => { setEditingNote(note); setShowForm(true) }}
          onDelete={deleteNote}
          onTogglePin={togglePin}
        />
      </div>
    </div>
  )
}

export default App
