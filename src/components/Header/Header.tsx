import { Link } from 'react-router';
import ThemeToggle from '../ThemeToggle/ThemeToggle';
import './Header.css';

export default function Header() {
  return (
    <header className="header">
      <div className="header__content container">
        <Link className="header__title" to="/">
          Where in the world?
        </Link>
        <ThemeToggle />
      </div>
    </header>
  );
}
