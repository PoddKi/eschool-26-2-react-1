import { PICKUP_POINTS } from '../data/books';

export function DeliveryOptions({ delivery, onChange }) {
  return (
    <div className="order-section">
      <h3>Доставка</h3>
      <div className="radio-group">
        <label className="radio-label">
          <input
            type="radio"
            name="delivery-method"
            value="pickup"
            checked={delivery.method === 'pickup'}
            onChange={() => onChange({ method: 'pickup' })}
          />
          Самовывоз
        </label>
        <label className="radio-label">
          <input
            type="radio"
            name="delivery-method"
            value="courier"
            checked={delivery.method === 'courier'}
            onChange={() => onChange({ method: 'courier' })}
          />
          Курьер
        </label>
      </div>

      {delivery.method === 'pickup' ? (
        <label className="field">
          <span>Пункт выдачи</span>
          <select
            value={delivery.point}
            onChange={(e) => onChange({ point: e.target.value })}
          >
            {PICKUP_POINTS.map((point) => (
              <option key={point} value={point}>
                {point}
              </option>
            ))}
          </select>
        </label>
      ) : (
        <div className="courier-fields">
          <label className="field">
            <span>Адрес доставки</span>
            <input
              type="text"
              value={delivery.address}
              placeholder="Город, улица, дом, квартира"
              onChange={(e) => onChange({ address: e.target.value })}
            />
          </label>
          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={delivery.giftWrap}
              onChange={(e) => onChange({ giftWrap: e.target.checked })}
            />
            Подарочная упаковка (+100 ₽)
          </label>
        </div>
      )}
    </div>
  );
}