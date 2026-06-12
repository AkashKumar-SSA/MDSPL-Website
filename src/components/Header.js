import React from 'react';
import '../App.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header-left">Company</div>
      <div className="header-right">
        <button className="btn primary">Create</button>
        <button className="btn">Import</button>
        <button className="btn">Export</button>
        <button className="icon-btn">⋯</button>
      </div>
    </header>
  );
}
