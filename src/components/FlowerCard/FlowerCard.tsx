import { Link } from "react-router-dom";
import styles from "./FlowerCard.module.css";
import { Loader } from "../Loader/Loader";
import type { Flower } from "../../types/flower";

type FlowerCardProps = {
  flower: Flower;
  onDelete: (id: number) => void;
  isLoading: boolean;
};

export function FlowerCard({ flower, onDelete, isLoading }: FlowerCardProps) {
  return (
    <article className={styles["flower-card"]}>
      <div className={styles["flower-card__head"]}>
        <h3>{flower.name}</h3>
        <span className={styles["flower-card__category"]}>
          {flower.category}
        </span>
      </div>

      <p className={styles["flower-card__description"]}>{flower.description}</p>

      <div className={styles["flower-card__meta"]}>
        <span>Цвет: {flower.color}</span>
        <span>Цена: {flower.price} ₽</span>
      </div>

      {isLoading && !flower.image && <Loader />}

      {!isLoading && !flower.image && (
        <img
          src="https://loremflickr.com/600/400/bouquet,flowers?lock=6"
          alt="image"
          className={styles["flower-image"]}
        />
      )}

      {!isLoading && flower.image && (
        <div className={styles["flower-image-block"]}>
          <img
            src={flower.image}
            alt="image"
            className={styles["flower-image"]}
          />
          {flower.inStock ? (
            <span className={`${styles["status"]} ${styles["status--ok"]}`}>
              В наличии
            </span>
          ) : (
            <span className={`${styles["status"]} ${styles["status--no"]}`}>
              Нет в наличии
            </span>
          )}
        </div>
      )}

      <div className={styles["flower-card__actions"]}>
        <Link to={`/edit/${flower.id}`} className="btn">
          Изменить
        </Link>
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
