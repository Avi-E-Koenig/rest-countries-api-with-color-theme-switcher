import { useTheme } from '../../hooks/useTheme';
import MoonIcon from '../icons/MoonIcon';
import SunIcon from '../icons/SunIcon';
import './ThemeToggle.css';

/** Named after the theme it switches to, as in the design. */
export default function ThemeToggle() {
  const { theme, toggleTheme } = useTheme();

  return (
    <button className="theme-toggle" type="button" onClick={toggleTheme}>
      <span className="theme-toggle__icon">{theme === 'dark' ? <SunIcon /> : <MoonIcon />}</span>
      {theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
    </button>
  );
}
