export const initialCards = [
  {
    id: 1,
    title: 'Солнечный свет',
    description: 'Доходит до Земли за 8 минут 20 секунд.',
    bgClass: 'card-amber',
  },
  {
    id: 2,
    title: 'Юпитер',
    description: 'В Юпитере поместилось бы больше 1300 Земель.',
    bgClass: 'card-blue',
  },
  {
    id: 3,
    title: 'Нейтронная звезда',
    description: 'Чайная ложка ее вещества весит миллиарды тонн.',
    bgClass: 'card-violet',
  },
  {
    id: 4,
    title: 'Луна',
    description: 'Каждый год удаляется от Земли примерно на 3,8 сантиметра.',
    bgClass: 'card-slate',
  },
  {
    id: 5,
    title: 'Венера',
    description: 'День на Венере длиннее ее собственного года.',
    bgClass: 'card-rose',
  },
  {
    id: 6,
    title: 'Олимп на Марсе',
    description: 'Самый высокий вулкан в Солнечной системе, его высота около 22 км.',
    bgClass: 'card-green',
  },
  {
    id: 7,
    title: 'Сатурн',
    description: 'Средняя плотность планеты меньше плотности воды.',
    bgClass: 'card-amber',
  },
  {
    id: 8,
    title: 'Черная дыра',
    description: 'Ее гравитация настолько сильна, что не выпускает даже свет.',
    bgClass: 'card-violet',
  },
];

export function filterCards(cards, query) {
  const normalized = query.trim().toLowerCase();
  if (!normalized) return cards;

  return cards.filter(
    (card) =>
      card.title.toLowerCase().includes(normalized) ||
      card.description.toLowerCase().includes(normalized)
  );
}