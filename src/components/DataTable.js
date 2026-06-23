import { useMemo, useState } from 'react';

function statusClassName(status) {
  return String(status || '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
}

function Cell({ column, row }) {
  if (column.key === 'status') {
    return (
      <span className={`status-badge status-${statusClassName(row.status)}`}>
        {row.status}
      </span>
    );
  }

  if (column.key === 'actions') {
    return (
      <button className="row-action" type="button" aria-label={`Open ${row.name} actions`}>
        <span className="more-icon" aria-hidden="true" />
      </button>
    );
  }

  return row[column.key];
}

export default function DataTable({ columns, rows, title }) {
  const [page, setPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(50);

  const totalPages = Math.max(1, Math.ceil(rows.length / rowsPerPage));
  const currentPage = Math.min(page, totalPages);
  const gridTemplateColumns = columns.map((column) => column.width).join(' ');
  const visibleRows = useMemo(() => {
    const start = (currentPage - 1) * rowsPerPage;
    return rows.slice(start, start + rowsPerPage);
  }, [currentPage, rows, rowsPerPage]);

  return (
    <section className="table-panel" aria-label={`${title} table`}>
      <div className="table-scroll">
        <div className="data-table" style={{ '--table-columns': gridTemplateColumns }}>
          <div className="table-header" role="row">
            {columns.map((column) => (
              <div className="th" key={column.key} role="columnheader">
                {column.label}
              </div>
            ))}
          </div>

          <div className="table-body">
            {visibleRows.map((row) => (
              <div className="tr" key={`${row.reference}-${row.serial}`} role="row">
                {columns.map((column) => (
                  <div className="td" key={column.key} role="cell">
                    <Cell column={column} row={row} />
                  </div>
                ))}
              </div>
            ))}

            {!visibleRows.length && (
              <div className="empty-state">
                No records found
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="pagination-bar">
        <label className="rows-select">
          <span>Rows per page :</span>
          <select
            onChange={(event) => {
              setRowsPerPage(Number(event.target.value));
              setPage(1);
            }}
            value={rowsPerPage}
          >
            <option value="25">25</option>
            <option value="50">50</option>
            <option value="100">100</option>
          </select>
        </label>

        <div className="pagination-controls">
          <button
            className="pager-button"
            disabled={currentPage === 1}
            onClick={() => setPage((value) => Math.max(1, value - 1))}
            type="button"
          >
            Prev
          </button>
          <span>{currentPage} / {totalPages}</span>
          <button
            className="pager-button"
            disabled={currentPage === totalPages}
            onClick={() => setPage((value) => Math.min(totalPages, value + 1))}
            type="button"
          >
            Next
          </button>
        </div>
      </div>
    </section>
  );
}
