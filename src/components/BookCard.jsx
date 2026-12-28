export function BookCard({ book, onChange }) {
  const isPaper = book.type === 'paper';
  const cover = book.cover || 'soft';
  const unitPrice = book.price + (isPaper && cover === 'hard' ? 200 : 0);

  return (
    <article className="book-card">
      <div className="book-card-header">
        <div>
          <h3>{book.title}</h3>
          <p className="muted">{book.author}</p>
        </div>
        <strong className="price">{unitPrice} ₽</strong>
      </div>

      <div className="qty-row">
        <span>Количество:</span>
        <div className="qty-controls">
          <button
            type="button"
            className="btn btn-small"
            onClick={() => onChange({ qty: Math.max(0, book.qty - 1) })}
            disabled={book.qty === 0}
          >
            −
          </button>
          <span className="qty-value">{book.qty}</span>
          <button
            type="button"
            className="btn btn-small"
            onClick={() => onChange({ qty: book.qty + 1 })}
          >
            +
          </button>
        </div>
        {book.qty > 0 && (
          <button
            type="button"
            className="btn-link"
            onClick={() => onChange({ qty: 0 })}
          >
            Сбросить
          </button>
        )}
      </div>

      <div className="radio-group">
        <span className="group-label">Формат:</span>
        <label className="radio-label">
          <input
            type="radio"
            name={`type-${book.id}`}
            value="paper"
            checked={isPaper}
            onChange={() => onChange({ type: 'paper', cover })}
          />
          Бумажная
        </label>
        <label className="radio-label">
          <input
            type="radio"
            name={`type-${book.id}`}
            value="ebook"
            checked={!isPaper}
            onChange={() => onChange({ type: 'ebook' })}
          />
          Электронная
        </label>
      </div>

      {isPaper && (
        <div className="radio-group">
          <span className="group-label">Обложка:</span>
          <label className="radio-label">
            <input
              type="radio"
              name={`cover-${book.id}`}
              value="soft"
              checked={cover === 'soft'}
              onChange={() => onChange({ cover: 'soft' })}
            />
            Мягкая (+0 ₽)
          </label>
          <label className="radio-label">
            <input
              type="radio"
              name={`cover-${book.id}`}
              value="hard"
              checked={cover === 'hard'}
              onChange={() => onChange({ cover: 'hard' })}
            />
            Твёрдая (+200 ₽)
          </label>
        </div>
      )}
    </article>
  );
}