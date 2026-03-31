import { useEffect, useState, type FormEvent } from "react";
import type { Flower, FlowerCategory, FlowerFormValues } from "../types/flower";

type FlowerFormProps = {
  categories: FlowerCategory[];
  initialValues: Flower | null;
  onSubmit: (values: FlowerFormValues) => void;
  onCancelEdit: () => void;
};

const emptyValues: FlowerFormValues = {
  name: "",
  color: "",
  price: 0,
  category: "Букет",
  inStock: true,
  description: "",
};

export function FlowerForm({
  categories,
  initialValues,
  onSubmit,
  onCancelEdit,
}: FlowerFormProps) {
  const [values, setValues] = useState<FlowerFormValues>(emptyValues);

  useEffect(() => {
    if (initialValues) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setValues({
        name: initialValues.name,
        color: initialValues.color,
        price: initialValues.price,
        category: initialValues.category,
        inStock: initialValues.inStock,
        description: initialValues.description,
      });
      return;
    }

    setValues(emptyValues);
  }, [initialValues]);

  const handleChange = <K extends keyof FlowerFormValues>(
    field: K,
    value: FlowerFormValues[K],
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (
      !values.name.trim() ||
      !values.color.trim() ||
      !values.description.trim() ||
      values.price <= 0
    ) {
      return;
    }

    onSubmit({
      ...values,
      name: values.name.trim(),
      color: values.color.trim(),
      description: values.description.trim(),
    });

    if (!initialValues) {
      setValues(emptyValues);
    }
  };

  return (
    <section className="form-card">
      <h2>
        {initialValues ? "Редактирование цветка" : "Добавить новый цветок"}
      </h2>

      <form className="flower-form" onSubmit={handleSubmit}>
        <input
          className="input"
          type="text"
          placeholder="Название"
          value={values.name}
          onChange={(event) => handleChange("name", event.target.value)}
        />

        <input
          className="input"
          type="text"
          placeholder="Цвет"
          value={values.color}
          onChange={(event) => handleChange("color", event.target.value)}
        />

        <input
          className="input"
          type="number"
          placeholder="Цена"
          min={1}
          value={values.price || ""}
          onChange={(event) =>
            handleChange("price", Number(event.target.value))
          }
        />

        <select
          className="select"
          value={values.category}
          onChange={(event) =>
            handleChange("category", event.target.value as FlowerCategory)
          }
        >
          {categories.map((category) => (
            <option key={category} value={category}>
              {category}
            </option>
          ))}
        </select>

        <textarea
          className="input textarea"
          placeholder="Описание"
          value={values.description}
          onChange={(event) => handleChange("description", event.target.value)}
        />

        <label className="checkbox-wrap">
          <input
            type="checkbox"
            checked={values.inStock}
            onChange={(event) => handleChange("inStock", event.target.checked)}
          />
          В наличии
        </label>

        <div className="form-actions">
          <button type="submit" className="btn">
            {initialValues ? "Сохранить изменения" : "Добавить"}
          </button>

          {initialValues && (
            <button
              type="button"
              className="btn btn--secondary"
              onClick={() => {
                onCancelEdit();
                setValues(emptyValues);
              }}
            >
              Отмена
            </button>
          )}
        </div>
      </form>
    </section>
  );
}
