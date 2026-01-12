const Toolbar = ({ onAdd, darkMode, setDarkMode, search, setSearch, sort, setSort }) => (
  <div className="toolbar" role="region" aria-label="Main toolbar">
    <button className="btn btn-primary" onClick={onAdd} aria-label="Add note">New Note</button>

    <div className="search" role="search">
      <svg width="18" height="18" viewBox="0 0 24 24" fill="none" style={{opacity:0.7}} xmlns="http://www.w3.org/2000/svg"><path d="M21 21l-4.35-4.35" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/><circle cx="11" cy="11" r="6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
      <input
        placeholder="Search notes, titles or content..."
        value={search}
        onChange={e => setSearch(e.target.value)}
        aria-label="Search notes"
      />
    </div>

    <select className="select" value={sort} onChange={e => setSort(e.target.value)} aria-label="Sort notes">
      <option value="newest">Newest</option>
      <option value="oldest">Oldest</option>
    </select>

    <button className="btn btn-ghost" onClick={() => setDarkMode(!darkMode)} aria-pressed={darkMode} aria-label="Toggle dark mode">
      {darkMode ? 'Light' : 'Dark'}
    </button>
  </div>
)

export default Toolbar
