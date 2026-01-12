import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const NoteCard = ({ note, onEdit, onDelete, onTogglePin }) => {
  const date = note.id ? new Date(note.id).toLocaleString() : ''

  const getTextColor = (hex) => {
    if (!hex) return undefined
    // remove # if present
    const h = hex.replace('#','')
    const r = parseInt(h.substring(0,2),16)
    const g = parseInt(h.substring(2,4),16)
    const b = parseInt(h.substring(4,6),16)
    // perceptive luminance
    const luma = (r*299 + g*587 + b*114) / 1000
    return luma > 180 ? '#0f1724' : '#f8fafc'
  }

  const bg = note.color || undefined
  const color = getTextColor(bg)

  return (
    <div
      className="note-card"
      style={{ background: bg, color }}
    >
      <div className="note-top">
        <div>
          <h3 className="note-title">{note.title || 'Untitled'}</h3>
          <div className="note-meta">{date}</div>
        </div>

        <div>
          <button
            className={`pin-badge ${note.pinned ? '' : 'inactive'}`}
            onClick={() => onTogglePin(note.id)}
            aria-pressed={note.pinned}
            aria-label={note.pinned ? 'Unpin note' : 'Pin note'}
          >
            {note.pinned ? '📌' : '📍'}
          </button>
        </div>
      </div>

      <div className="note-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {note.content || '_No content_'}
        </ReactMarkdown>
      </div>

      <div className="note-actions">
        <button className="chip chip-ghost" onClick={() => onEdit(note)} aria-label={`Edit ${note.title || 'note'}`}>Edit</button>
        <button className="chip chip-danger" onClick={() => onDelete(note.id)} aria-label={`Delete ${note.title || 'note'}`}>Delete</button>
      </div>
    </div>
  )
}

export default NoteCard
