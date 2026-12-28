export function GiftSection({ isGift, giftNote, onChange }) {
  return (
    <div className="order-section">
      <h3>Подарок</h3>
      <label className="checkbox-row">
        <input
          type="checkbox"
          checked={isGift}
          onChange={(e) => onChange({ isGift: e.target.checked })}
        />
        Это подарок
      </label>

      {isGift && (
        <label className="field">
          <span>Подпись на открытке</span>
          <textarea
            rows={3}
            value={giftNote}
            placeholder="Например: С днём рождения!"
            onChange={(e) => onChange({ giftNote: e.target.value })}
          />
        </label>
      )}
    </div>
  );
}