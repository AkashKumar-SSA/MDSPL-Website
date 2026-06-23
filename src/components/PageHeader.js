export default function PageHeader({
  actions,
  onAction,
  onSearch,
  searchTerm,
  title,
}) {
  return (
    <header className="page-header">
      <div className="title-group">
        <h1>{title}</h1>
      </div>

      <div className="header-actions">
        <label className="search-box">
          <span className="search-icon" aria-hidden="true" />
          <input
            aria-label={`Search ${title}`}
            onChange={(event) => onSearch(event.target.value)}
            placeholder="Search"
            type="search"
            value={searchTerm}
          />
        </label>

        {actions.map((action) => (
          <button
            className={`action-button ${action.id === 'create' || action.id === 'edit' ? 'primary' : ''} ${action.iconOnly ? 'icon-only' : ''}`}
            key={action.id}
            onClick={() => onAction(action)}
            title={action.label}
            type="button"
          >
            {action.iconOnly ? <span className="more-icon" aria-hidden="true" /> : action.label}
          </button>
        ))}
      </div>
    </header>
  );
}
