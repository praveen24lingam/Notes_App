import NoteCard from './NoteCard.jsx'

const NotesList = ({ notes, onAdd, ...actions }) => {
  if (!notes.length) {
    return (
      <div className="empty-state">
        <h2>No notes yet</h2>
        <p>Create your first note and keep everything organized.</p>
        <button className="btn btn-primary" onClick={onAdd}>Create Note</button>
      </div>
    )
  }

  return (
    <div className="notes-container">
      {notes.map(note => (
        <NoteCard key={note.id} note={note} {...actions} />
      ))}
    </div>
  )
}

export default NotesList
