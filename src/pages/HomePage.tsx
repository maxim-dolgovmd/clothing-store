import { useMemo, useState } from "react";
import { useOutletContext } from "react-router-dom";
import { FiltersBar } from "../components/FiltersBar/FiltersBar";
import { FlowerList } from "../components/FlowerList/FlowerList";
import type { FlowerCategory } from "../types/flower";
import type { LayoutContext } from "../App";
import { categories } from "../consts/flowers.const";

export function HomePage() {
  const { flowers, deleteFlower, isLoading } =
    useOutletContext<LayoutContext>();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "Все" | FlowerCategory
  >("Все");
  const [onlyInStock, setOnlyInStock] = useState(false);

  const filteredFlowers = useMemo(() => {
    return flowers.filter((flower) => {
      const matchesSearch =
        flower.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        flower.description.toLowerCase().includes(searchTerm.toLowerCase());

      const matchesCategory =
        selectedCategory === "Все" || flower.category === selectedCategory;

      const matchesStock = !onlyInStock || flower.inStock;

      return matchesSearch && matchesCategory && matchesStock;
    });
  }, [flowers, onlyInStock, searchTerm, selectedCategory]);

  return (
    <div className="box">
      <FiltersBar
        searchTerm={searchTerm}
        selectedCategory={selectedCategory}
        categories={categories}
        onlyInStock={onlyInStock}
        onSearchChange={setSearchTerm}
        onCategoryChange={setSelectedCategory}
        onOnlyInStockChange={setOnlyInStock}
      />

      <FlowerList
        flowers={filteredFlowers}
        isLoading={isLoading}
        onDelete={deleteFlower}
      />
    </div>
  );
}
