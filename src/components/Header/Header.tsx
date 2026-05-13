import { Link } from "react-router-dom";
import styles from "./Header.module.css";
import { Container } from "../Container/Container";
import { useTheme } from "../ThemeContext/useTheme";
import { ToggleSwitch } from "../ToggleSwitch/ToggleSwitch";

export function Header() {
  const { theme, toggleTheme } = useTheme();
  return (
    <div className={styles["header-wrapper"]}>
      <Container>
        <div className={styles["header-box"]}>
          <Link to="/">
            <div className={styles["header-icon"]}>S</div>
          </Link>
          <div className={styles["header-actions"]}>
            <ToggleSwitch
              checked={theme === "dark"}
              onChange={toggleTheme}
              label={theme === "dark" ? "Светлая тема" : "Тёмная тема"}
            />
            <Link to="/new" className="btn btn--primary">
              Добавить цветок
            </Link>
          </div>
        </div>
      </Container>
    </div>
  );
}
