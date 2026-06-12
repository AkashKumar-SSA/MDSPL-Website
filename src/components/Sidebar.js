import React from 'react';
import '../App.css';

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="sidebar-top">MGDH</div>
      <nav className="sidebar-nav">
        <button className="nav-item active">Overview</button>
        <button className="nav-item">Partners</button>
        <button className="nav-item">Reports</button>
        <button className="nav-item">Settings</button>
      </nav>
      <div className="sidebar-footer">v1.0</div>
    </aside>
  );
}
