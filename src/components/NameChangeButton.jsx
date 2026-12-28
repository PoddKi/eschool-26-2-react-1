export function NameChangeButton({ onNameChange }) {
  return (
    <button type="button" className="btn" onClick={onNameChange}>
      Сменить имя
    </button>
  );
}