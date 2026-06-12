import React from 'react';
import '../App.css';

const tabs = [
  'All',
  'Dealers',
  'Partners',
  'Collaborators',
  'Pending',
  'Active',
  'Archived',
  'Custom',
];

export default function TabsList() {
  return (
    <div className="tabs-list">
      {tabs.map((t, i) => (
        <button key={i} className={`tab ${i === 0 ? 'active' : ''}`}>
          {t}
        </button>
      ))}
    </div>
  );
}
