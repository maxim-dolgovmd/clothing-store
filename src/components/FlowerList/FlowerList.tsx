import { FlowerCard } from "../FlowerCard/FlowerCard";
import styles from "./FlowerList.module.css";
import type { Flower } from "../../types/flower";

type FlowerListProps = {
  flowers: Flower[];
  onDelete: (id: number) => void;
  isLoading: boolean;
};

export function FlowerList({ flowers, onDelete, isLoading }: FlowerListProps) {
  if (flowers.length === 0) {
    return (
      <p className={styles["empty-message"]}>
        По вашему запросу цветы не найдены.
      </p>
    );
  }

  return (
    <section className={styles["flowers-grid"]}>
      {flowers.map((flower) => (
        <FlowerCard
          key={flower.id}
          isLoading={isLoading}
          flower={flower}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
