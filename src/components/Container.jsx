import { useState } from 'react';
import { Greeting } from './Greeting';
import { NameChangeButton } from './NameChangeButton';

const NAMES = ['Алексей', 'Мария', 'Кирилл', 'Анна', 'Дмитрий', 'Елена', 'Иван', 'Ольга'];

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
    </section>
  );
}