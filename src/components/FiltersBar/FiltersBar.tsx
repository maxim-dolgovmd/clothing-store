import styles from "./FiltersBar.module.css";
import type { FlowerCategory } from "../../types/flower";

type FiltersBarProps = {
  searchTerm: string;
  selectedCategory: "Все" | FlowerCategory;
  categories: FlowerCategory[];
  onlyInStock: boolean;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: "Все" | FlowerCategory) => void;
  onOnlyInStockChange: (value: boolean) => void;
};

export function FiltersBar({
  searchTerm,
  selectedCategory,
  categories,
  onlyInStock,
  onSearchChange,
  onCategoryChange,
  onOnlyInStockChange,
}: FiltersBarProps) {
  return (
    <section className={styles["filters-bar"]}>
      <input
        className="input"
        type="text"
        placeholder="Поиск по названию или описанию"
        value={searchTerm}
        onChange={(event) => onSearchChange(event.target.value)}
      />

      <select
        className="select"
        value={selectedCategory}
        onChange={(event) =>
          onCategoryChange(event.target.value as "Все" | FlowerCategory)
        }
      >
        <option value="Все">Все категории</option>
        {categories.map((category) => (
          <option key={category} value={category}>
            {category}
          </option>
        ))}
      </select>

      <label className="checkbox-wrap">
        <input
          type="checkbox"
          checked={onlyInStock}
          onChange={(event) => onOnlyInStockChange(event.target.checked)}
        />
        Только в наличии
      </label>
    </section>
  );
}
