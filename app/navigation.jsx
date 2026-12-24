'use client';

import { useRef, useState } from 'react';

export default function Navigation({ children }) {
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);

  function closeMenu() {
    setOpen(false);
    toggle.current.focus();
  }

  return <nav className="navigation" aria-label="Principal"
    onBlur={event => { if (!event.currentTarget.contains(event.relatedTarget)) setOpen(false); }}
    onKeyDown={event => { if (event.key === 'Escape' && open) closeMenu(); }}>
    <button type="button" ref={toggle} className="menu-toggle" aria-expanded={open} aria-controls="sections"
      onClick={() => setOpen(!open)}>
      {open ? 'Cerrar' : 'Menú'}
      <span aria-hidden="true" />
    </button>
    <div id="sections" className="sections" onClick={event => {
      if (event.target.closest('a')) setOpen(false);
    }}>
      {children}
    </div>
  </nav>;
}
