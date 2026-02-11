import { Link } from "react-router-dom";
import "./BurgerMenu.css";

export default function BurgerMenu({ menu }: { menu: { title: string; to: string }[] }) {
  return (
    <div className="burger-menu">
      {menu.map(({ title, to }) => (
        <Link key={to} to={to} className="burger-item">
          {title}
        </Link>
      ))}
    </div>
  );
}
