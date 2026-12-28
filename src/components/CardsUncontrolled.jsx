import { useRef, useState } from 'react';
import { initialCards, filterCards } from '../data/cards';
import { CardList } from './CardList';

export function CardsUncontrolled() {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);

  const filteredCards = filterCards(initialCards, query);

  const handleClear = () => {
    setQuery('');
    if (inputRef.current) {
      inputRef.current.value = '';
      inputRef.current.focus();
    }
  };

  return (
    <section className="block">
      <h2>Задача 3.2. Карточки с фильтром (неконтролируемый инпут)</h2>

      <div className="filter-bar">
        <input
          ref={inputRef}
          type="text"
          className="filter-input"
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