export type FlowerCategory = "Букет" | "Комнатный" | "Садовый";

export type Flower = {
  id: number;
  name: string;
  color: string;
  price: number;
  category: FlowerCategory;
  inStock: boolean;
  description: string;
  image: string;
};

export type FlowerFormValues = Omit<Flower, "id">;
