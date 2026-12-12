import { screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { mockCountriesFetch } from '../../test/fixtures';
import { renderApp } from '../../test/renderApp';

beforeEach(() => void mockCountriesFetch());
afterEach(() => vi.restoreAllMocks());

const heading = (name: string) => screen.findByRole('heading', { level: 1, name });

test('shows every detail of the country', async () => {
  renderApp('/country/BEL');
  await heading('Belgium');

  expect(screen.getByAltText('Flag of Belgium')).toHaveAttribute(
    'src',
    expect.stringMatching(/svg$/),
  );
  for (const [label, value] of [
    ['Native Name', 'België'],
    ['Population', '11,858,610'],
    ['Region', 'Europe'],
    ['Sub Region', 'Western Europe'],
    ['Capital', 'Brussels'],
    ['Top Level Domain', '.be'],
    ['Currencies', 'Euro'],
    ['Languages', 'Dutch, French, German'],
  ]) {
    expect(screen.getByText(`${label}:`).nextElementSibling).toHaveTextContent(value);
  }
  await waitFor(() => expect(document.title).toBe('Belgium | Where in the world?'));
});

test('fills the gaps in the data with "None"', async () => {
  renderApp('/country/ATA');
  await heading('Antarctica');
  expect(screen.getByText('Capital:').nextElementSibling).toHaveTextContent('None');
  expect(screen.getByText('Currencies:').nextElementSibling).toHaveTextContent('None');
});

test('accepts the code in lower case', async () => {
  renderApp('/country/bel');
  expect(await heading('Belgium')).toBeInTheDocument();
});

test('an unknown code shows the not-found page', async () => {
  renderApp('/country/XXX');
  expect(await heading('Page not found')).toBeInTheDocument();
});

test('Back returns to the filtered list it came from', async () => {
  const router = renderApp('/?search=belg');
  await userEvent.click(await screen.findByRole('link', { name: 'Belgium' }));
  await heading('Belgium');

  await userEvent.click(screen.getByRole('button', { name: 'Back' }));
  expect(await screen.findByRole('searchbox')).toHaveValue('belg');
  expect(router.state.location.search).toBe('?search=belg');
});

test('Back goes home when the country was opened directly', async () => {
  const router = renderApp('/country/BEL');
  await heading('Belgium');
  await userEvent.click(screen.getByRole('button', { name: 'Back' }));
  expect(await heading('Countries')).toBeInTheDocument();
  expect(router.state.location.pathname).toBe('/');
});

test('border countries link to their own pages', async () => {
  const router = renderApp('/country/BEL');
  await userEvent.click(await screen.findByRole('link', { name: 'France' }));

  expect(await heading('France')).toBeInTheDocument();
  expect(router.state.location.pathname).toBe('/country/FRA');
});

test('a country without neighbours says "None"', async () => {
  renderApp('/country/BRA');
  const title = await screen.findByRole('heading', { name: 'Border Countries:' });
  expect(title.nextElementSibling).toHaveTextContent('None');
});
