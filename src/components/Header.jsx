import React from 'react';
import { navItems } from '../data/content';

export default function Header({ activePage, setActivePage }) {
  return (
    <header className="site-header">
      <div>
        <div className="brand">Pragna Labs</div>
        <div className="tagline">AI services and software systems for modern businesses</div>
      </div>

      <nav className="nav-tabs" aria-label="Primary navigation">
        {navItems.map((item) => {
          const active = activePage === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActivePage(item.id)}
              className={active ? 'nav-button active' : 'nav-button'}
            >
              {item.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
}
