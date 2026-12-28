export function Greeting({ name, hasChanged }) {
  return (
    <p className="greeting">
      {hasChanged
        ? `Привет, у тебя поменялось имя, теперь ты ${name}!`
        : `Привет, ${name}!`}
    </p>
  );
}