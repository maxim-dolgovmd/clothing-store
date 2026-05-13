import { Navigate, useNavigate, useOutletContext, useParams } from "react-router-dom";
import { FlowerForm } from "../components/FlowerForm/FlowerForm";
import type { FlowerFormValues } from "../types/flower";
import type { LayoutContext } from "../App";
import { categories } from "../consts/flowers.const";

export function EditFlowerPage() {
  const { id } = useParams<{ id: string }>();
  const { flowers, updateFlower } = useOutletContext<LayoutContext>();
  const navigate = useNavigate();

  const flowerId = Number(id);
  const flower = flowers.find((item) => item.id === flowerId);

  if (!flower) {
    return <Navigate to="/" replace />;
  }

  const handleSubmit = (values: FlowerFormValues) => {
    updateFlower(flowerId, values);
    navigate("/");
  };

  return (
    <FlowerForm
      categories={categories}
      initialValues={flower}
      onSubmit={handleSubmit}
      onCancel={() => navigate("/")}
    />
  );
}
