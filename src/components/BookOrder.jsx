import { useState } from 'react';
import { initialBooks, PICKUP_POINTS } from '../data/books';
import { BookCard } from './BookCard';
import { DeliveryOptions } from './DeliveryOptions';
import { GiftSection } from './GiftSection';
import { OrderSummary } from './OrderSummary';

const INITIAL_DELIVERY = {
  method: 'pickup',
  point: PICKUP_POINTS[0],
  address: '',
  giftWrap: false,
};

export function BookOrder() {
  const [books, setBooks] = useState(initialBooks);
  const [delivery, setDelivery] = useState(INITIAL_DELIVERY);
  const [isGift, setIsGift] = useState(false);
  const [giftNote, setGiftNote] = useState('');
  const [sent, setSent] = useState(false);

  const handleBookChange = (id, patch) => {
    setBooks((prev) =>
      prev.map((book) => (book.id === id ? { ...book, ...patch } : book))
    );
    setSent(false);
  };

  const handleDeliveryChange = (patch) => {
    setDelivery((prev) => ({ ...prev, ...patch }));
    setSent(false);
  };

  const handleGiftChange = (patch) => {
    if ('isGift' in patch) setIsGift(patch.isGift);
    if ('giftNote' in patch) setGiftNote(patch.giftNote);
    setSent(false);
  };

  const handleReset = () => {
    setBooks(initialBooks);
    setDelivery(INITIAL_DELIVERY);
    setIsGift(false);
    setGiftNote('');
    setSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (booksCount === 0) return;
    setSent(true);
  };

  // Производные значения — вычисляем при рендере
  const booksCount = books.reduce((sum, book) => sum + book.qty, 0);
  const booksTotal = books.reduce((sum, book) => {
    const coverExtra = book.type === 'paper' && book.cover === 'hard' ? 200 : 0;
    return sum + book.qty * (book.price + coverExtra);
  }, 0);
  const giftWrapCost = delivery.method === 'courier' && delivery.giftWrap ? 100 : 0;
  const total = booksTotal + giftWrapCost;

  const order = {
    books: books
      .filter((book) => book.qty > 0)
      .map((book) => ({
        id: book.id,
        title: book.title,
        qty: book.qty,
        type: book.type,
        ...(book.type === 'paper' ? { cover: book.cover || 'soft' } : {}),
      })),
    delivery:
      delivery.method === 'courier'
        ? {
            method: 'courier',
            address: delivery.address,
            giftWrap: delivery.giftWrap,
          }
        : {
            method: 'pickup',
            point: delivery.point,
          },
    isGift,
    ...(isGift ? { giftNote } : {}),
    booksCount,
    total,
  };

  return (
    <section className="block">
      <h2>Задача 2. Заказ книг</h2>

      <form className="order-form" onSubmit={handleSubmit}>
        <div className="books-grid">
          {books.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onChange={(patch) => handleBookChange(book.id, patch)}
            />
          ))}
        </div>

        <DeliveryOptions delivery={delivery} onChange={handleDeliveryChange} />
        <GiftSection isGift={isGift} giftNote={giftNote} onChange={handleGiftChange} />
        <OrderSummary booksCount={booksCount} total={total} />

        <div className="actions-row">
          <button type="submit" className="btn btn-primary" disabled={booksCount === 0}>
            Оформить заказ
          </button>
          <button type="button" className="btn" onClick={handleReset}>
            Сбросить
          </button>
        </div>
      </form>

      {sent && (
        <div className="order-result">
          <h3>Заказ оформлен</h3>
          <pre>{JSON.stringify(order, null, 2)}</pre>
        </div>
      )}
    </section>
  );
}