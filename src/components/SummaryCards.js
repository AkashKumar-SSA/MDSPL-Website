function SummaryCard({ card }) {
  return (
    <article className="summary-card" style={{ '--accent-bg': card.bg, '--accent-fg': card.fg, '--accent-border': card.border }}>
      <div
        className={`metric-icon ${card.icon}`}
        aria-hidden="true"
      />
      <div className="summary-card-copy">
        <p>{card.title}</p>
        <strong>{card.value}</strong>
      </div>
    </article>
  );
}

export default function SummaryCards({ cards }) {
  return (
    <section className="summary-cards">
      {cards.map((card) => (
        <SummaryCard key={card.id} card={card} />
      ))}
    </section>
  );
}
