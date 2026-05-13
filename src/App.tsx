import { useEffect, useState } from "react";
import { Outlet } from "react-router-dom";
import type { Flower, FlowerFormValues } from "./types/flower";
import "./App.css";
import { Header } from "./components/Header/Header.tsx";
import { Container } from "./components/Container/Container.tsx";
import { ThemeProvider } from "./components/ThemeContext/ThemeContext.tsx";

export type LayoutContext = {
  flowers: Flower[];
  isLoading: boolean;
  addFlower: (values: FlowerFormValues) => void;
  updateFlower: (id: number, values: FlowerFormValues) => void;
  deleteFlower: (id: number) => void;
};

function App() {
  const [flowers, setFlowers] = useState<Flower[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(false);

  useEffect(() => {
    const controller = new AbortController();

    (async () => {
      try {
        setIsLoading(true);
        const res = await fetch("/flowers.json", { signal: controller.signal });
        if (!res.ok) return;

        const data: unknown = await res.json();
        if (!Array.isArray(data)) return;
        setFlowers(data as Flower[]);
        setIsLoading(false);
      } catch (error) {
        setIsLoading(false);
        if (error instanceof DOMException && error.name === "AbortError")
          return;
        console.error(error);
      }
    })();

    return () => controller.abort();
  }, []);

  const addFlower = (values: FlowerFormValues) => {
    const nextId =
      flowers.length > 0 ? Math.max(...flowers.map((item) => item.id)) + 1 : 1;
    setFlowers((prev) => [...prev, { ...values, id: nextId }]);
  };

  const updateFlower = (id: number, values: FlowerFormValues) => {
    setFlowers((prev) =>
      prev.map((flower) =>
        flower.id === id ? { ...flower, ...values, id } : flower,
      ),
    );
  };

  const deleteFlower = (id: number) => {
    setFlowers((prev) => prev.filter((flower) => flower.id !== id));
  };

  const context: LayoutContext = {
    flowers,
    addFlower,
    updateFlower,
    deleteFlower,
    isLoading,
  };

  return (
    <ThemeProvider>
      <div className="shop-page">
        <Header />
        <main className="shop-content">
          <Container>
            <Outlet context={context} />
          </Container>
        </main>
      </div>
    </ThemeProvider>
  );
}

export default App;
