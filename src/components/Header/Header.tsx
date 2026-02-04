
import './Header.css';

export default function Header() {
  const MENU = [
    { title: 'На главную', to: 'home' },
    { title: 'Работы', to: 'services' },
    { title: 'Отзывы', to: 'portfolio' },
    { title: 'Блог', to: 'aboutus' },
  ];

  const styleLogo = {
    background: 'yellow',
  };

  return (
    <header>
      <div className="logo" style={styleLogo}>
        Logo React
      </div>

      <nav>
        <ul>
          {MENU.map(({ title, to }) => (
            <li key={to}>{title}</li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
