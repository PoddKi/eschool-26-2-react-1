import { Card } from './Card';

export function CardList({ cards }) {
  if (cards.length === 0) {
    return <p className="muted">Ничего не найдено</p>;
  }

  return (
    <div className="cards-grid">
      {cards.map((card) => (
        <Card
          key={card.id}
          title={card.title}
          description={card.description}
          bgClass={card.bgClass}
        />
      ))}
    </div>
  );
}