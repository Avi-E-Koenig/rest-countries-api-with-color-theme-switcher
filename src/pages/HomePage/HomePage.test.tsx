import { screen, within } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { countries, mockCountriesFetch } from '../../test/fixtures';
import { renderApp } from '../../test/renderApp';

beforeEach(() => void mockCountriesFetch());
afterEach(() => vi.restoreAllMocks());

/** The names on the visible cards, in order. */
async function cardNames() {
  return (await screen.findAllByRole('heading', { level: 2 })).map((h) => h.textContent);
}

test('shows a card for every country in the data', async () => {
  renderApp();
  expect(await cardNames()).toEqual(countries.map((country) => country.name));
});

test('a card shows the flag and facts, and links to the country', async () => {
  renderApp();
  const card = (await screen.findByRole('heading', { name: 'Belgium' })).closest('article')!;

  expect(within(card).getByAltText('Flag of Belgium')).toBeInTheDocument();
  expect(card).toHaveTextContent('Population: 11,858,610Region: EuropeCapital: Brussels');
  expect(within(card).getByRole('link')).toHaveAttribute('href', '/country/BEL');
});

test('a country without a capital says "None"', async () => {
  renderApp();
  const card = (await screen.findByRole('heading', { name: 'Antarctica' })).closest('article')!;
  expect(card).toHaveTextContent('Capital: None');
});
