import React from 'react';

const Header = ({ totalNotes = 0, pinnedNotes = 0 }) => {
  return (
    <header>
      <div className="brand">
        <div className="brand-icon" aria-hidden="true">📝</div>
        <div>
          <h1>Notes Studio</h1>
          <p className="muted">Markdown notes • Search • Pin • Offline</p>
        </div>
      </div>

      <div className="header-right" aria-label="Notes summary">
        <span className="stat-pill"><strong>{totalNotes}</strong> Notes</span>
        <span className="stat-pill"><strong>{pinnedNotes}</strong> Pinned</span>
      </div>
    </header>
  )
}

export default Header;
