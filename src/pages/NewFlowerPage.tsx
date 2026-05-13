import { useNavigate, useOutletContext } from "react-router-dom";
import { FlowerForm } from "../components/FlowerForm/FlowerForm";
import type { FlowerFormValues } from "../types/flower";
import type { LayoutContext } from "../App";
import { categories } from "../consts/flowers.const";

export function NewFlowerPage() {
  const { addFlower } = useOutletContext<LayoutContext>();
  const navigate = useNavigate();

  const handleSubmit = (values: FlowerFormValues) => {
    addFlower(values);
    navigate("/");
  };

  return (
    <FlowerForm
      categories={categories}
      initialValues={null}
      onSubmit={handleSubmit}
      onCancel={() => navigate("/")}
    />
  );
}
