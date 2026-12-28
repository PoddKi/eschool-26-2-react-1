import { useEffect, useState } from 'react';
import { QuoteCard } from './QuoteCard';
import { CategorySelect } from './CategorySelect';

export function Quotes() {
  const [quote, setQuote] = useState(null);
  const [category, setCategory] = useState('');
  const [status, setStatus] = useState('loading'); // 'loading' | 'error' | 'ready'
  const [errorMessage, setErrorMessage] = useState('');
  const [requestId, setRequestId] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    const url =
      requestId === 0 && !category
        ? '/api/quoteoftheday'
        : category
          ? `/api/randomquotes?categories=${encodeURIComponent(category)}`
          : '/api/randomquotes';

    async function loadQuote() {
      setStatus('loading');
      setErrorMessage('');

      try {
        const response = await fetch(url, { signal: controller.signal });

        if (!response.ok) {
          throw new Error(`Ошибка загрузки: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();

        if (!Array.isArray(data) || data.length === 0) {
          throw new Error('API вернул пустой список цитат');
        }

        setQuote(data[0]);
        setStatus('ready');
      } catch (err) {
        if (err.name === 'AbortError') {
          return;
        }
        setErrorMessage(err.message || 'Не удалось загрузить цитату');
        setStatus('error');
      }
    }

    loadQuote();

    return () => {
      controller.abort();
    };
  }, [category, requestId]);

  const handleCategoryChange = (nextCategory) => {
    setCategory(nextCategory);
    setRequestId((id) => id + 1);
  };

  const handleRandomQuote = () => {
    setCategory('');
    setRequestId((id) => id + 1);
  };

  const handleRetry = () => {
    setRequestId((id) => id + 1);
  };

  return (
    <section className="block">
      <h2>Задача 5. Цитаты</h2>

      <div className="quotes-controls">
        <CategorySelect value={category} onChange={handleCategoryChange} />
        <button type="button" className="btn btn-primary" onClick={handleRandomQuote}>
          Получить случайную цитату
        </button>
      </div>

      {status === 'loading' && <p className="muted">Загрузка...</p>}

      {status === 'error' && (
        <div className="quote-error">
          <p>{errorMessage}</p>
          <button type="button" className="btn" onClick={handleRetry}>
            Повторить
          </button>
        </div>
      )}

      {status === 'ready' && quote && <QuoteCard quote={quote} />}
    </section>
  );
}