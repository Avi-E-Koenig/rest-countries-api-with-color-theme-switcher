import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import { setSystemTheme } from '../../test/systemTheme';
import ThemeToggle from './ThemeToggle';

afterEach(() => {
  vi.restoreAllMocks();
  localStorage.clear();
  delete document.documentElement.dataset.theme;
  setSystemTheme('light');
});

test('switches the theme and remembers the choice', async () => {
  render(<ThemeToggle />);
  await userEvent.click(screen.getByRole('button', { name: 'Dark Mode' }));

  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
  expect(localStorage.getItem('theme')).toBe('dark');

  await userEvent.click(screen.getByRole('button', { name: 'Light Mode' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'light');
  expect(localStorage.getItem('theme')).toBe('light');
});

test('follows the system theme, live, until a choice is made', async () => {
  render(<ThemeToggle />);
  expect(screen.getByRole('button', { name: 'Dark Mode' })).toBeInTheDocument();
  act(() => setSystemTheme('dark'));
  expect(screen.getByRole('button', { name: 'Light Mode' })).toBeInTheDocument();
  await userEvent.click(screen.getByRole('button', { name: 'Light Mode' }));

  act(() => setSystemTheme('light'));
  act(() => setSystemTheme('dark'));
  expect(screen.getByRole('button', { name: 'Dark Mode' })).toBeInTheDocument();
});

test('the stored choice wins over the system theme', () => {
  localStorage.setItem('theme', 'light');
  setSystemTheme('dark');
  render(<ThemeToggle />);
  expect(screen.getByRole('button', { name: 'Dark Mode' })).toBeInTheDocument();
});

test('still switches when the browser blocks localStorage', async () => {
  vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
    throw new DOMException('Blocked', 'SecurityError');
  });
  vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
    throw new DOMException('Blocked', 'SecurityError');
  });
  render(<ThemeToggle />);
  await userEvent.click(screen.getByRole('button', { name: 'Dark Mode' }));
  expect(document.documentElement).toHaveAttribute('data-theme', 'dark');
});
