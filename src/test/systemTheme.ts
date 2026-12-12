/** jsdom has no matchMedia. This stand-in answers the one query the app asks: is the system dark? */
let dark = false;
const listeners = new Set<() => void>();

window.matchMedia = () =>
  ({
    get matches() {
      return dark;
    },
    addEventListener: (_type: string, listener: () => void) => listeners.add(listener),
    removeEventListener: (_type: string, listener: () => void) => listeners.delete(listener),
  }) as unknown as MediaQueryList;

export function setSystemTheme(theme: 'light' | 'dark') {
  dark = theme === 'dark';
  listeners.forEach((listener) => listener());
}
