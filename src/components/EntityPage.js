import { useMemo, useState } from 'react';
import PageHeader from './PageHeader';
import SummaryCards from './SummaryCards';
import DataTable from './DataTable';

function filterRows(rows, searchTerm) {
  const query = searchTerm.trim().toLowerCase();
  return !query
    ? rows
    : rows.filter((row) =>
        Object.values(row).some((value) =>
          String(value).toLowerCase().includes(query)
        )
      );
}

export default function EntityPage({ page }) {
  const [searchTerm, setSearchTerm] = useState('');

  const rows = useMemo(
    () => filterRows(page.rows, searchTerm),
    [page.rows, searchTerm]
  );

  const handleAction = (action) => {
    const message = action.id === 'more'
      ? `${page.title} menu`
      : `${action.label} is ready for API wiring`;
    window.dispatchEvent(new CustomEvent('mgdh-toast', { detail: message }));
  };

  return (
    <main className="main-area">
      <PageHeader
        actions={page.actions}
        onAction={handleAction}
        onSearch={setSearchTerm}
        searchTerm={searchTerm}
        title={page.title}
      />
      <SummaryCards cards={page.cards} />
      <DataTable columns={page.columns} rows={rows} title={page.title} />
    </main>
  );
}
