export function OrderSummary({ booksCount, total }) {
  return (
    <div className="order-summary">
      <p>
        Выбрано книг: <strong>{booksCount}</strong>
      </p>
      <p>
        Итого: <strong>{total} ₽</strong>
      </p>
    </div>
  );
}