import { Link } from "react-router-dom";
import { useContext } from "react";
import { ThemeContext } from "../../ThemeContext";
import "./Header.css";

export default function Header() {
  const MENU = [
    { title: "На главную", to: "/" },
    { title: "Работы", to: "/jobs" },
    { title: "Отзывы", to: "/portfolio" },
    { title: "Блог", to: "/blog" },
  ];

  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <header>
      <div className="logo">Logo</div>

      <nav>
        <ul>
          {MENU.map(({ title, to }) => (
            <li key={to}>
              <Link to={to}>{title}</Link>
            </li>
          ))}
        </ul>
      </nav>

      <div className="header-right">
        <Link to="/register" className="register-btn">
          Регистрация
        </Link>

        <button className="theme-btn" onClick={toggleTheme}>
          {theme === "light" ? "🌞" : "🌙"}
        </button>
      </div>
    </header>
  );
}