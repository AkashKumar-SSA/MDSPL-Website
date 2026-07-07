import { useMemo, useState } from 'react';
import PageHeader from '../components/PageHeader';
import './DashboardPage.css';

const headerActions = [
  { id: 'invite', label: 'Invited User' },
  { id: 'open-rate', label: 'Open Rate List' },
  { id: 'order-report', label: 'Order Wise Report' },
  { id: 'warehouse-report', label: 'Warehouse Report' },
  { id: 'refresh', label: 'Refresh', iconOnly: true },
];

const topCardsRow1 = [
  { id: 'card-1', label: 'Total Invoices', value: '8,981', tone: 'blue' },
  { id: 'card-2', label: 'Approved Orders', value: '4,276', tone: 'green' },
  { id: 'card-3', label: 'Pending Approvals', value: '1,164', tone: 'purple' },
];

const topCardsRow2 = [
  { id: 'card-4', label: 'Today Completed', value: '2,085', tone: 'blue' },
  { id: 'card-5', label: 'New Partners', value: '54', tone: 'green' },
  { id: 'card-6', label: 'Warehouse Queue', value: '18', tone: 'purple' },
];

const tabs = ['All', 'Pending', 'Approved', 'Completed', 'Hold', 'Review', 'Synced'];

const performers = [
  { id: 1, rank: '🥇', name: 'Nandan Kumar Singh Bogusare', location: 'Patna', amount: '75 MT', status: 'All' },
  { id: 2, rank: '🥈', name: 'Rajesh Kumar', location: 'Gaya', amount: '54 MT', status: 'Approved' },
  { id: 3, rank: '🥉', name: 'Anjali Sharma', location: 'Nalanda', amount: '62 MT', status: 'Pending' },
  { id: 4, rank: '4', name: 'Suman Kumari', location: 'Sitamarhi', amount: '91 MT', status: 'Hold' },
  { id: 5, rank: '5', name: 'Karan Singh', location: 'Vaishali', amount: '88 MT', status: 'Completed' },
];

const paymentSeries = [
  { month: 'Jul', value: 40 },
  { month: 'Aug', value: 54 },
  { month: 'Sep', value: 61 },
  { month: 'Oct', value: 74 },
  { month: 'Nov', value: 62 },
  { month: 'Dec', value: 88 },
  { month: 'Jan', value: 92 },
  { month: 'Feb', value: 77 },
  { month: 'Mar', value: 105 },
  { month: 'Apr', value: 118 },
  { month: 'May', value: 97 },
  { month: 'Jun', value: 124 },
];

const chartLines = {
  blue: [120, 140, 130, 170, 160, 190, 180, 205, 190, 225, 210, 240],
  violet: [90, 105, 120, 135, 128, 153, 146, 175, 160, 190, 176, 208],
};

const toneMap = {
  blue: {
    bg: 'var(--blue-50)',
    border: 'var(--blue-500)',
    fg: 'var(--blue-600)',
  },
  green: {
    bg: 'var(--green-100)',
    border: 'var(--green-600)',
    fg: 'var(--green-600)',
  },
  purple: {
    bg: 'var(--purple-100)',
    border: 'var(--purple-600)',
    fg: 'var(--purple-600)',
  },
};

function buildPath(values, height, offsetX = 16) {
  const max = Math.max(...values);
  return values
    .map((value, index) => {
      const x = offsetX + index * 28;
      const y = height - Math.round((value / max) * (height - 32)) - 20;
      return `${index === 0 ? 'M' : 'L'} ${x} ${y}`;
    })
    .join(' ');
}

function DashboardCard({ card }) {
  const tone = toneMap[card.tone] || toneMap.blue;

  return (
    <article
      className="dashboard-card"
      style={{
        '--card-bg': tone.bg,
        '--card-border': tone.border,
        '--card-fg': tone.fg,
      }}
    >
      <div className="dashboard-card-label">{card.label}</div>
      <div className="dashboard-card-value">{card.value}</div>
    </article>
  );
}

function DashboardPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState(tabs[0]);

  const filteredPerformers = useMemo(() => {
    return performers.filter((performer) => {
      const search = searchTerm.trim().toLowerCase();
      const matchesSearch = !search ||
        performer.name.toLowerCase().includes(search) ||
        performer.location.toLowerCase().includes(search);
      const matchesTab = activeTab === 'All' || performer.status === activeTab;
      return matchesSearch && matchesTab;
    });
  }, [searchTerm, activeTab]);

  const handleAction = (action) => {
    const message = action.id === 'refresh'
      ? 'Dashboard refreshed'
      : `${action.label} is ready for API wiring`;

    window.dispatchEvent(new CustomEvent('mgdh-toast', { detail: message }));
  };

  const axisPoints = buildPath(chartLines.blue, 172);
  const secondPoints = buildPath(chartLines.violet, 172);

  return (
    <main className="dashboard-page">
      <div className="dashboard-heading">
        <PageHeader
          actions={headerActions}
          onAction={handleAction}
          onSearch={setSearchTerm}
          searchTerm={searchTerm}
          title="Dashboard"
        />
      </div>

      <section className="dashboard-card-grid">
        {topCardsRow1.map((card) => (
          <DashboardCard key={card.id} card={card} />
        ))}
      </section>

      <section className="dashboard-tabs-row" role="tablist">
        {tabs.map((tab) => (
          <button
            className={tab === activeTab ? 'dashboard-tab active' : 'dashboard-tab'}
            key={tab}
            onClick={() => setActiveTab(tab)}
            type="button"
          >
            {tab}
          </button>
        ))}
      </section>

      <section className="dashboard-card-grid">
        {topCardsRow2.map((card) => (
          <DashboardCard key={card.id} card={card} />
        ))}
      </section>

      <section className="dashboard-trend-panel dashboard-panel">
        <div className="dashboard-panel-header">
          <div>
            <h2>Monthly Trend</h2>
            <p>Revenue and shipment movement over the last year</p>
          </div>
          <div className="dashboard-pill">Live</div>
        </div>

        <div className="trend-chart">
          <svg viewBox="0 0 368 220" aria-hidden="true" role="img">
            <defs>
              <linearGradient id="line-gradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgba(59, 130, 246, 0.32)" />
                <stop offset="100%" stopColor="rgba(59, 130, 246, 0.06)" />
              </linearGradient>
            </defs>
            <g className="grid-lines" opacity="0.24">
              {[...Array(6)].map((_, index) => (
                <line
                  key={index}
                  x1="16"
                  x2="352"
                  y1={28 + index * 28}
                  y2={28 + index * 28}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                />
              ))}
            </g>
            <path d={`${axisPoints} L 340 200 L 16 200 Z`} fill="url(#line-gradient)" />
            <path d={axisPoints} fill="none" stroke="#2563eb" strokeWidth="3" strokeLinecap="round" />
            <path d={secondPoints} fill="none" stroke="#7c3aed" strokeWidth="3" strokeLinecap="round" strokeDasharray="8 8" />
            {chartLines.blue.map((value, index) => (
              <circle
                key={`dot-a-${index}`}
                cx={16 + index * 28}
                cy={172 - Math.round((value / Math.max(...chartLines.blue)) * 152)}
                r="4"
                fill="#2563eb"
              />
            ))}
            {chartLines.violet.map((value, index) => (
              <circle
                key={`dot-b-${index}`}
                cx={16 + index * 28}
                cy={172 - Math.round((value / Math.max(...chartLines.violet)) * 152)}
                r="4"
                fill="#7c3aed"
              />
            ))}
          </svg>

          <div className="chart-x-labels">
            {paymentSeries.map((point) => (
              <span key={point.month}>{point.month}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="dashboard-split-grid">
        <div className="dashboard-panel top-performers-panel">
          <div className="dashboard-panel-header">
            <h2>Top Performers (MO)</h2>
            <button className="dashboard-link" type="button">View all</button>
          </div>

          <div className="performers-list">
            {filteredPerformers.map((performer) => (
              <div key={performer.id} className="performer-row">
                <div className="performer-rank">{performer.rank}</div>
                <div className="performer-details">
                  <span className="performer-name">{performer.name}</span>
                  <span className="performer-location">{performer.location}</span>
                </div>
                <div className="performer-amount">{performer.amount}</div>
              </div>
            ))}

            {!filteredPerformers.length && (
              <div className="performer-empty">No performers found.</div>
            )}
          </div>
        </div>

        <div className="dashboard-panel payment-summary-panel">
          <div className="dashboard-panel-header">
            <h2>Monthly Payment Summary</h2>
            <button className="dashboard-pill small" type="button">MT</button>
          </div>
          <div className="payment-chart">
            <div className="payment-bars">
              {paymentSeries.map((point) => (
                <div
                  key={point.month}
                  className="payment-bar"
                  style={{ height: `${Math.max(point.value, 20)}%` }}
                />
              ))}
            </div>
            <div className="payment-labels">
              {paymentSeries.map((point) => (
                <span key={point.month}>{point.month}</span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}

export default DashboardPage;
