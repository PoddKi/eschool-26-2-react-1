export function TimerControls({ isRunning, onToggle, onBack, onForward, onReset }) {
  return (
    <div className="actions-row">
      <button type="button" className="btn btn-primary" onClick={onToggle}>
        {isRunning ? 'Стоп' : 'Старт'}
      </button>
      <button type="button" className="btn" onClick={onBack}>
        −5 сек
      </button>
      <button type="button" className="btn" onClick={onForward}>
        +5 сек
      </button>
      <button type="button" className="btn" onClick={onReset}>
        Сброс
      </button>
    </div>
  );
}