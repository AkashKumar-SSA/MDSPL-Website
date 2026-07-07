import { useMemo } from 'react';
import { brand } from '../data/mockData';

function MenuItem({ item, active, collapsed, isPinned, onNavigate, onPinToggle }) {
  return (
    <div className="nav-row">
      <button
        className={`nav-item ${active ? 'active' : ''}`}
        onClick={() => onNavigate(item.id)}
        title={collapsed ? item.label : undefined}
        type="button"
      >
        <span className={`nav-icon nav-icon-${item.icon}`} aria-hidden="true" />
        <span className="nav-label">{item.label}</span>
      </button>
      {!collapsed && (
        <button
          className={`pin-button ${isPinned ? 'pinned' : ''}`}
          onClick={(event) => {
            event.stopPropagation();
            onPinToggle(item.id);
          }}
          type="button"
          aria-label={isPinned ? `Unpin ${item.label}` : `Pin ${item.label}`}
        >
          <span className="pin-icon">{isPinned ? '★' : '☆'}</span>
        </button>
      )}
    </div>
  );
}

export default function Sidebar({
  activePageId,
  collapsed,
  items,
  pinnedMenuIds,
  recentMenuIds,
  onNavigate,
  onPinToggle,
  onToggle,
}) {
  const itemMap = useMemo(
    () => Object.fromEntries(items.map((item) => [item.id, item])),
    [items]
  );

  const pinnedItems = useMemo(
    () => pinnedMenuIds.map((id) => itemMap[id]).filter(Boolean),
    [itemMap, pinnedMenuIds]
  );

  const recentItems = useMemo(
    () =>
      recentMenuIds
        .map((id) => itemMap[id])
        .filter(Boolean)
        .filter((item) => !pinnedMenuIds.includes(item.id)),
    [itemMap, pinnedMenuIds, recentMenuIds]
  );

  const menuGroups = useMemo(() => {
    return items.reduce((groups, item) => {
      if (!groups[item.group]) {
        groups[item.group] = [];
      }
      groups[item.group].push(item);
      return groups;
    }, {});
  }, [items]);

  return (
    <aside className={`sidebar ${collapsed ? 'sidebar-collapsed' : ''}`} aria-label="Magadh navigation">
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

      <div className="sidebar-body">
        <section className="sidebar-section">
          <div className="sidebar-section-title">Pinned</div>
          <div className="sidebar-group">
            {pinnedItems.length > 0 ? (
              pinnedItems.map((item) => (
                <MenuItem
                  key={item.id}
                  item={item}
                  active={activePageId === item.id}
                  collapsed={collapsed}
                  isPinned
                  onNavigate={onNavigate}
                  onPinToggle={onPinToggle}
                />
              ))
            ) : (
              <div className="sidebar-empty">No pinned menus</div>
            )}
          </div>
        </section>

        <section className="sidebar-section">
          <div className="sidebar-section-title">Recent</div>
          <div className="sidebar-group">
            {recentItems.length > 0 ? (
              recentItems.map((item) => (
                <MenuItem
                  key={item.id}
                  item={item}
                  active={activePageId === item.id}
                  collapsed={collapsed}
                  isPinned={pinnedMenuIds.includes(item.id)}
                  onNavigate={onNavigate}
                  onPinToggle={onPinToggle}
                />
              ))
            ) : (
              <div className="sidebar-empty">No recent menus</div>
            )}
          </div>
        </section>

        <section className="sidebar-section sidebar-menu-list">
          <div className="sidebar-section-title">All Menus</div>
          <nav className="sidebar-nav" aria-label="Menu list">
            {Object.entries(menuGroups).map(([group, groupItems]) => (
              <div className="menu-group" key={group}>
                {!collapsed && <div className="sidebar-group-title">{group}</div>}
                <div className="sidebar-group">
                  {groupItems.map((item) => (
                    <MenuItem
                      key={item.id}
                      item={item}
                      active={activePageId === item.id}
                      collapsed={collapsed}
                      isPinned={pinnedMenuIds.includes(item.id)}
                      onNavigate={onNavigate}
                      onPinToggle={onPinToggle}
                    />
                  ))}
                </div>
              </div>
            ))}
          </nav>
        </section>
      </div>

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
