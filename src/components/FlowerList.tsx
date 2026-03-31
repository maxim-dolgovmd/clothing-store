import { FlowerCard } from "./FlowerCard";
import type { Flower } from "../types/flower";

type FlowerListProps = {
  flowers: Flower[];
  onEdit: (id: number) => void;
  onDelete: (id: number) => void;
};

export function FlowerList({ flowers, onEdit, onDelete }: FlowerListProps) {
  if (flowers.length === 0) {
    return <p className="empty-message">По вашему запросу цветы не найдены.</p>;
  }

  return (
    <section className="flowers-grid">
      {flowers.map((flower) => (
        <FlowerCard
          key={flower.id}
          flower={flower}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </section>
  );
}
