import { screen, waitFor, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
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

const searchbox = () => screen.findByRole('searchbox', { name: 'Search for a country' });

test('searching narrows the list, the count and the URL', async () => {
  const router = renderApp();
  await userEvent.type(await searchbox(), 'fran');

  await waitFor(async () => expect(await cardNames()).toEqual(['France']));
  expect(screen.getByText('1 country')).toHaveAttribute('aria-live', 'polite');
  expect(router.state.location.search).toBe('?search=fran');
});

test('clearing the search shows every country and a clean URL', async () => {
  const router = renderApp('/?search=fran');
  await userEvent.clear(await searchbox());

  await waitFor(async () => expect(await cardNames()).toHaveLength(countries.length));
  expect(router.state.location.search).toBe('');
});

test('a search in the URL fills the field and filters the list', async () => {
  renderApp('/?search=aland');
  expect(await searchbox()).toHaveValue('aland');
  expect(await cardNames()).toEqual(['Åland Islands']);
});

test('the site title resets the field along with the URL', async () => {
  renderApp('/?search=fran');
  await searchbox();
  await userEvent.click(screen.getByRole('link', { name: 'Where in the world?' }));
  expect(await searchbox()).toHaveValue('');
});

test('says so when nothing matches', async () => {
  renderApp('/?search=zz');
  expect(await screen.findByText(/No countries match/)).toBeInTheDocument();
  expect(screen.getByText('0 countries')).toHaveAttribute('aria-live', 'polite');
});

test('choosing a region narrows the list and the URL, keeping the search', async () => {
  const router = renderApp('/?search=b');
  await userEvent.click(await screen.findByRole('combobox', { name: 'Filter by region' }));
  await userEvent.click(screen.getByRole('option', { name: 'America' }));

  expect(await cardNames()).toEqual(['Brazil']);
  expect(router.state.location.search).toBe('?search=b&region=Americas');
});

test('"All regions" removes the filter', async () => {
  const router = renderApp('/?region=Europe');
  const filter = await screen.findByRole('combobox');
  expect(filter).toHaveTextContent('Europe');

  await userEvent.click(filter);
  await userEvent.click(screen.getByRole('option', { name: 'All regions' }));
  expect(await cardNames()).toHaveLength(countries.length);
  expect(router.state.location.search).toBe('');
});

test('ignores a region that does not exist', async () => {
  renderApp('/?region=Atlantis');
  expect(await cardNames()).toHaveLength(countries.length);
  expect(screen.getByRole('combobox')).toHaveTextContent('Filter by Region');
});
