import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test, vi } from 'vitest';
import RegionFilter from './RegionFilter';

/** Renders the filter with focus on it, as after tabbing to it. */
async function setup(value = '') {
  const onChange = vi.fn<(region: string) => void>();
  render(<RegionFilter value={value} onChange={onChange} />);
  await userEvent.tab();
  return { onChange, combobox: screen.getByRole('combobox') };
}

/** The option aria-activedescendant points at. */
function activeOption() {
  const id = screen.getByRole('combobox').getAttribute('aria-activedescendant');
  return id ? document.getElementById(id)?.textContent : null;
}

test('is closed until it is used', async () => {
  const { combobox } = await setup();
  expect(combobox).toHaveFocus();
  expect(combobox).toHaveAttribute('aria-expanded', 'false');
  expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  expect(activeOption()).toBeNull();
});

test.each(['{ArrowDown}', '{ArrowUp}', '{Enter}', ' '])('opens with %j', async (key) => {
  const { combobox, onChange } = await setup();
  await userEvent.keyboard(key);
  expect(combobox).toHaveAttribute('aria-expanded', 'true');
  expect(activeOption()).toBe('Africa');
  expect(onChange).not.toHaveBeenCalled();
});

test('arrows, Home and End move the highlight and stop at the ends', async () => {
  await setup();
  await userEvent.keyboard('{Enter}{ArrowUp}');
  expect(activeOption()).toBe('Africa');
  await userEvent.keyboard('{ArrowDown}');
  expect(activeOption()).toBe('America');
  await userEvent.keyboard('{End}{ArrowDown}');
  expect(activeOption()).toBe('Oceania');
  await userEvent.keyboard('{Home}');
  expect(activeOption()).toBe('Africa');
});

test('a letter jumps to the next option that starts with it', async () => {
  await setup();
  await userEvent.keyboard('e');
  expect(activeOption()).toBe('Europe');
  await userEvent.keyboard('a');
  expect(activeOption()).toBe('Africa');
  await userEvent.keyboard('a');
  expect(activeOption()).toBe('America');
});

test.each(['{Enter}', ' '])('%j picks the highlighted region and closes', async (key) => {
  const { combobox, onChange } = await setup();
  await userEvent.keyboard(`{ArrowDown}{ArrowDown}${key}`);
  expect(onChange).toHaveBeenCalledExactlyOnceWith('Americas');
  expect(combobox).toHaveAttribute('aria-expanded', 'false');
  expect(combobox).toHaveFocus();
});

test.each(['{Escape}', '{Tab}'])('%s closes without picking anything', async (key) => {
  const { combobox, onChange } = await setup();
  await userEvent.keyboard(`{ArrowDown}${key}`);
  expect(combobox).toHaveAttribute('aria-expanded', 'false');
  expect(onChange).not.toHaveBeenCalled();
});

test('opens on the chosen region, with "All regions" on top', async () => {
  const { combobox, onChange } = await setup('Europe');
  expect(combobox).toHaveTextContent('Europe');

  await userEvent.keyboard('{Enter}');
  expect(activeOption()).toBe('Europe');
  expect(screen.getByRole('option', { selected: true })).toHaveTextContent('Europe');

  await userEvent.keyboard('{Home}{Enter}');
  expect(onChange).toHaveBeenCalledExactlyOnceWith('');
});
