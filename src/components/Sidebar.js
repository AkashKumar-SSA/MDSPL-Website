import { brand } from '../data/mockData';

export default function Sidebar({
  activePageId,
  collapsed,
  items,
  onNavigate,
  onToggle,
}) {
  return (
    <aside className="sidebar" aria-label="Magadh navigation">
      <div className="company-info">
        <button className="brand-mark" type="button" onClick={() => onNavigate('dashboard')} aria-label="Open dashboard">
          M
        </button>
        <div className="brand-copy">
          <div className="brand-name">{brand.name}</div>
          <div className="brand-version">{brand.version}</div>
        </div>
        <button className="sidebar-toggle" type="button" onClick={onToggle} aria-label="Toggle menu">
          <span />
          <span />
          <span />
        </button>
      </div>

      <nav className="sidebar-nav" aria-label="Main menu">
        {items.map((item) => (
          <button
            className={`nav-item ${activePageId === item.id ? 'active' : ''}`}
            key={item.id}
            onClick={() => onNavigate(item.id)}
            title={collapsed ? item.label : undefined}
            type="button"
          >
            <span className={`nav-icon nav-icon-${item.icon}`} aria-hidden="true" />
            <span className="nav-label">{item.label}</span>
          </button>
        ))}
      </nav>

      <button className="account-card" type="button" onClick={() => onNavigate('profile')}>
        <span className="avatar">{brand.account.initials}</span>
        <span className="account-copy">
          <span className="account-name">{brand.account.name}</span>
          <span className="account-email">{brand.account.email}</span>
        </span>
        <span className="account-chevron" aria-hidden="true" />
      </button>
    </aside>
  );
}
