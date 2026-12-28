import { useState } from 'react';
import { Greeting } from './Greeting';
import { NameChangeButton } from './NameChangeButton';
import { Card } from './Card';

const NAMES = ['Алексей', 'Маша', 'Кирилл', 'Аня', 'Дима', 'Лена', 'Ваня', 'Оля'];

function getRandomName(exclude) {
  const pool = exclude ? NAMES.filter((n) => n !== exclude) : NAMES;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function Container() {
  const [name, setName] = useState(() => getRandomName());
  const [hasChanged, setHasChanged] = useState(false);

  const handleNameChange = () => {
    setName((prev) => getRandomName(prev));
    setHasChanged(true);
  };

  return (
    <section className="block">
      <h2>Задача 1. Приветствие</h2>

      <div className="greeting-box">
        <Greeting name={name} hasChanged={hasChanged} />
        <NameChangeButton onNameChange={handleNameChange} />
      </div>

      <div className="cards-grid">
        <Card title="Компоненты" description="Интерфейс делится на независимые блоки." bgClass="card-blue">
          <span className="card-badge">JSX</span>
        </Card>
        <Card title="Props" description="Данные передаются сверху вниз." bgClass="card-green">
          <small>Read-only</small>
        </Card>
        <Card title="State" description="Локальное состояние вызывает ре-рендер." bgClass="card-amber" />
        <Card title="События" description="Колбэки передают действия наверх." bgClass="card-rose">
          <span className="card-badge">onClick</span>
        </Card>
        <Card title="Без children" description="В этой карточке дочерний контент не передан." bgClass="card-violet" />
        <Card title="Переиспользование" description="Один компонент — разное наполнение." bgClass="card-slate">
          <em>Card x6</em>
        </Card>
      </div>
    </section>
  );
}