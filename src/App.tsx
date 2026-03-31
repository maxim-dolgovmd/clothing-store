import { useEffect, useMemo, useState } from "react";
import { FiltersBar } from "./components/FiltersBar.tsx";
import { FlowerForm } from "./components/FlowerForm.tsx";
import { FlowerList } from "./components/FlowerList.tsx";
import type { Flower, FlowerFormValues, FlowerCategory } from "./types/flower";
import "./App.css";
import { initialFlowers } from "./consts/flowers.const.ts";

const categories: FlowerCategory[] = ["Букет", "Комнатный", "Садовый"];
const FLOWERS_STORAGE_KEY = "flower-shop-items";

const loadFlowersFromStorage = (): Flower[] => {
  try {
    const rawData = localStorage.getItem(FLOWERS_STORAGE_KEY);
    if (!rawData) {
      return initialFlowers;
    }

    const parsedData: unknown = JSON.parse(rawData);
    if (!Array.isArray(parsedData)) {
      return initialFlowers;
    }

    return parsedData as Flower[];
  } catch {
    return initialFlowers;
  }
};

function App() {
  const [flowers, setFlowers] = useState<Flower[]>(loadFlowersFromStorage);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    "Все" | FlowerCategory
  >("Все");
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [editingFlowerId, setEditingFlowerId] = useState<number | null>(null);

  useEffect(() => {
    localStorage.setItem(FLOWERS_STORAGE_KEY, JSON.stringify(flowers));
  }, [flowers]);

  const flowerToEdit = useMemo(
    () => flowers.find((flower) => flower.id === editingFlowerId) ?? null,
    [editingFlowerId, flowers],
  );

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

  const handleSubmit = (values: FlowerFormValues) => {
    if (editingFlowerId === null) {
      const nextId =
        flowers.length > 0
          ? Math.max(...flowers.map((item) => item.id)) + 1
          : 1;
      setFlowers((prev) => [...prev, { ...values, id: nextId }]);
      return;
    }

    setFlowers((prev) =>
      prev.map((flower) =>
        flower.id === editingFlowerId
          ? { ...flower, ...values, id: editingFlowerId }
          : flower,
      ),
    );
    setEditingFlowerId(null);
  };

  const handleDelete = (id: number) => {
    setFlowers((prev) => prev.filter((flower) => flower.id !== id));
    if (editingFlowerId === id) {
      setEditingFlowerId(null);
    }
  };

  return (
    <main className="shop-page">
      <header className="shop-header">
        <h1 className="shop-title">Магазин цветов</h1>
        <p className="shop-subtitle">
          Добавляйте, редактируйте и удаляйте карточки цветов
        </p>
      </header>

      <FlowerForm
        categories={categories}
        initialValues={flowerToEdit}
        onCancelEdit={() => setEditingFlowerId(null)}
        onSubmit={handleSubmit}
      />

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
        onEdit={setEditingFlowerId}
        onDelete={handleDelete}
      />
    </main>
  );
}

export default App;
