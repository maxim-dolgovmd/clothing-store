import type { Flower } from "../types/flower";

type FlowerCardProps = {
  flower: Flower;
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

export function FlowerCard({ flower, onEdit, onDelete }: FlowerCardProps) {
  return (
    <article className="flower-card">
      <div className="flower-card__head">
        <h3>{flower.name}</h3>
        <span className="flower-card__category">{flower.category}</span>
      </div>

      <p className="flower-card__description">{flower.description}</p>

      <div className="flower-card__meta">
        <span>Цвет: {flower.color}</span>
        <span>Цена: {flower.price} ₽</span>
      </div>

      <div className="flower-card__status">
        {flower.inStock ? (
          <span className="status status--ok">В наличии</span>
        ) : (
          <span className="status status--no">Нет в наличии</span>
        )}
      </div>

      <div className="flower-card__actions">
        <button type="button" className="btn" onClick={() => onEdit(flower.id)}>
          Изменить
        </button>
        <button
          type="button"
          className="btn btn--danger"
          onClick={() => onDelete(flower.id)}
        >
          Удалить
        </button>
      </div>
    </article>
  );
}
