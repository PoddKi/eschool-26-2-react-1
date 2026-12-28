export function Card({ title, description, bgClass = '', children }) {
  return (
    <article className={`info-card ${bgClass}`.trim()}>
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {children}
    </article>
  );
}