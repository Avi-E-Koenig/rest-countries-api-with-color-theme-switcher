import { useEffect, useState, useSyncExternalStore } from 'react';

export type Theme = 'light' | 'dark';

/** Also read by the inline script in index.html, which applies it before the first paint. */
const storageKey = 'theme';

// Reading or writing localStorage throws when the browser blocks site data; the theme then lasts one visit.
function readStoredTheme(): Theme | null {
  try {
    const stored = localStorage.getItem(storageKey);
    return stored === 'light' || stored === 'dark' ? stored : null;
  } catch {
    return null;
  }
}

function storeTheme(theme: Theme) {
  try {
    localStorage.setItem(storageKey, theme);
  } catch {
    // nothing to do: the choice still applies to this visit
  }
}

const systemDark = '(prefers-color-scheme: dark)';

function subscribeToSystem(onChange: () => void) {
  const query = matchMedia(systemDark);
  query.addEventListener('change', onChange);
  return () => query.removeEventListener('change', onChange);
}

/** The visitor's choice once they made one; until then the system's theme, live. */
export function useTheme() {
  const [chosen, setChosen] = useState(readStoredTheme);
  const systemIsDark = useSyncExternalStore(
    subscribeToSystem,
    () => matchMedia(systemDark).matches,
  );
  const theme: Theme = chosen ?? (systemIsDark ? 'dark' : 'light');

  useEffect(() => {
    if (chosen) document.documentElement.dataset.theme = chosen;
  }, [chosen]);

  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setChosen(next);
    storeTheme(next);
  }

  return { theme, toggleTheme };
}
