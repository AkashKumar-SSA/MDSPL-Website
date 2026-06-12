import React, { useState } from 'react';
import '../App.css';

const cardData = [
  { 
    id: 'total',
    title: 'Total Partners', 
    value: '8881',
    icon: '👥',
    color: 'purple',
    bgColor: '#f3e8ff',
    textColor: '#9333ea',
    borderColor: '#a855f7'
  },
  { 
    id: 'active',
    title: 'Active Partners', 
    value: '8,124',
    icon: '✓',
    color: 'blue',
    bgColor: '#dbeafe',
    textColor: '#2563eb',
    borderColor: '#3b82f6'
  },
  { 
    id: 'inactive',
    title: 'Inactive Partners', 
    value: '500',
    icon: '✕',
    color: 'red',
    bgColor: '#fee2e2',
    textColor: '#dc2626',
    borderColor: '#ef4444'
  },
  { 
    id: 'blocked',
    title: 'Blocked Partners', 
    value: '500',
    icon: '⚠',
    color: 'orange',
    bgColor: '#ffedd5',
    textColor: '#ea580c',
    borderColor: '#f97316'
  },
];

function SummaryCard({ card }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="card"
      style={{
        borderColor: isHovered ? card.borderColor : '#e2e8f0',
        borderStyle: 'solid',
        borderWidth: isHovered ? '1.5px' : '1px',
        backgroundColor: isHovered ? card.bgColor : '#ffffff',
        boxShadow: isHovered 
          ? `0px 0px 0.98px rgba(24,24,27,0.3), 0px 1.96px 3.92px rgba(24,24,27,0.1)` 
          : 'none',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div
        className="card-icon"
        style={{
          backgroundColor: card.bgColor,
          borderRadius: isHovered ? '12px' : '8px',
        }}
      >
        {card.icon}
      </div>
      <div className="card-content">
        <div 
          className="card-title" 
          style={{ color: card.textColor }}
        >
          {card.title}
        </div>
        <div className="card-value">{card.value}</div>
      </div>
    </div>
  );
}

export default function SummaryCards() {
  return (
    <section className="summary-cards">
      {cardData.map((card) => (
        <SummaryCard key={card.id} card={card} />
      ))}
    </section>
  );
}
