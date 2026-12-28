export function QuoteCard({ quote }) {
  return (
    <figure className="quote-card">
      <blockquote className="quote-text">«{quote.quote}»</blockquote>
      <figcaption className="quote-meta">
        <span className="quote-author">— {quote.author || 'Неизвестный автор'}</span>
        {quote.work && <span className="muted"> ({quote.work})</span>}
      </figcaption>
      {Array.isArray(quote.categories) && quote.categories.length > 0 && (
        <div className="quote-tags">
          {quote.categories.map((cat) => (
            <span key={cat} className="card-badge">
              {cat}
            </span>
          ))}
        </div>
      )}
    </figure>
  );
}