import React from 'react';
import '../App.css';

const headers = ['#', 'Name', 'Info', 'More', 'Status', 'User'];

const rows = [
  ['1', 'MINDS', '—', '—', 'Pending', 'Aakash'],
  ['2', 'Suman Kumari', '—', '—', 'Pending Approval', 'Suman'],
  ['3', 'Karan Singh', '—', '—', 'Awaiting Approval', 'Karan'],
  ['4', 'Ajay Kumar', '—', '—', 'Inactive Partner', 'Ajay'],
  ['5', 'Anjali Singh', '—', '—', 'Inactive Partner', 'Anjali'],
  ['6', 'Riya Sharma', '—', '—', 'Awaiting Verification', 'Riya'],
  ['7', 'Sanjay Prasad', '—', '—', 'Pending Verification', 'Sanjay'],
  ['8', 'Neha Verma', '—', '—', 'Active Partner', 'Neha'],
  ['9', 'Pooja Kumari', '—', '—', 'New Partner', 'Pooja'],
  ['10', 'Vikram Yadav', '—', '—', 'New Partner', 'Vikram'],
];

export default function DataTable() {
  return (
    <div className="data-table">
      <div className="table-header">
        {headers.map((h, i) => (
          <div key={i} className={`th th-${i}`}>{h}</div>
        ))}
      </div>
      <div className="table-body">
        {rows.map((r, ri) => (
          <div key={ri} className="tr">
            {r.map((c, ci) => (
              <div key={ci} className={`td td-${ci}`}>{c}</div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}
