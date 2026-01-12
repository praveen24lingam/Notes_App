import { useEffect, useState } from 'react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const COLORS = [
  '#ffffff',
  '#f28b82',
  '#fbbc04',
  '#fff475',
  '#ccff90',
  '#a7ffeb',
  '#cbf0f8',
  '#aecbfa',
  '#d7aefb'
]

const AddEditNoteForm = ({ editingNote, onSave, onCancel }) => {
  const [title, setTitle] = useState('')
  const [content, setContent] = useState('')
  const [color, setColor] = useState('#ffffff')

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title)
      setContent(editingNote.content)
      setColor(editingNote.color || '#ffffff')
    } else {
      setTitle('')
      setContent('')
      setColor('#ffffff')
    }
  }, [editingNote])

  const submit = (e) => {
    e.preventDefault()
    if (!title.trim() || !content.trim()) return

    onSave(
      editingNote
        ? { ...editingNote, title, content, color }
        : { title, content, color }
    )
  }

  return (
    <form className="form" onSubmit={submit}>
      <div className="form-head">
        <strong>{editingNote ? 'Edit Note' : 'Add Note'}</strong>
        <div>
          <button type="button" className="btn btn-ghost" onClick={onCancel} aria-label="Close form">✖</button>
        </div>
      </div>

      <input
        placeholder="Title"
        value={title}
        onChange={e => setTitle(e.target.value)}
        aria-label="Note title"
      />

      <div className="color-picker">
        {COLORS.map(c => (
          <span
            key={c}
            className={`color-dot ${color === c ? 'active' : ''}`}
            style={{ background: c }}
            onClick={() => setColor(c)}
          />
        ))}
      </div>

      <div className="editor">
        <textarea
          placeholder="Write in Markdown..."
          value={content}
          onChange={e => setContent(e.target.value)}
          aria-label="Note content"
        />

        <div className="preview">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {content || '*Live preview...*'}
          </ReactMarkdown>
        </div>
      </div>

      <div className="controls">
        <button type="submit" className="btn btn-primary" aria-label="Save note">Save</button>
        <button type="button" className="btn btn-ghost" onClick={onCancel} aria-label="Cancel">Cancel</button>
      </div>
    </form>
  )
}

export default AddEditNoteForm
