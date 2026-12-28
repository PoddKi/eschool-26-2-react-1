import { useRef, useState } from 'react';
import { initialCards, filterCards } from '../data/cards';
import { CardList } from './CardList';

export function CardsControlled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filteredCards = filterCards(initialCards, query);

  const handleClear = () => {
    setQuery('');
    inputRef.current?.focus();
  };

  return (
    <section className="block">
      <h2>Задача 3.1. Карточки с фильтром (контролируемый инпут)</h2>

      <div className="filter-bar">
        <input
          ref={inputRef}
          type="text"
          className="filter-input"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Поиск по заголовку или описанию..."
        />
        <button type="button" className="btn" onClick={handleClear}>
          Очистить
        </button>
      </div>

      <CardList cards={filteredCards} />
    </section>
  );
}