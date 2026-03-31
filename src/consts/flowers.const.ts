import type { Flower } from "../types/flower";

export const initialFlowers: Flower[] = [
  {
    id: 1,
    name: "Роза Эквадор",
    color: "Красный",
    price: 3200,
    category: "Букет",
    inStock: true,
    description: "Классический букет из 15 роз.",
  },
  {
    id: 2,
    name: "Орхидея Фаленопсис",
    color: "Белый",
    price: 2900,
    category: "Комнатный",
    inStock: true,
    description: "Неприхотливый комнатный цветок в кашпо.",
  },
  {
    id: 3,
    name: "Лаванда садовая",
    color: "Фиолетовый",
    price: 950,
    category: "Садовый",
    inStock: false,
    description: "Ароматный многолетник для дачи.",
  },
];
