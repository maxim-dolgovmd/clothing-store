import { Link } from "react-router-dom";

export function NotFoundPage() {
  return (
    <section className="not-found">
      <h2>Страница не найдена</h2>
      <p>Запрошенный адрес не существует.</p>
      <Link to="/" className="btn">
        На главную
      </Link>
    </section>
  );
}
