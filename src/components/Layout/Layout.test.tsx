import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, expect, test, vi } from 'vitest';
import { mockCountriesFetch } from '../../test/fixtures';
import { renderApp } from '../../test/renderApp';

afterEach(() => vi.restoreAllMocks());

test('says it is loading, then shows the page', async () => {
  mockCountriesFetch();
  renderApp();

  expect(screen.getByRole('status')).toHaveTextContent('Loading countries…');
  expect(await screen.findByRole('heading', { name: 'Countries' })).toBeInTheDocument();
});

test('offers a retry when the data fails to load', async () => {
  mockCountriesFetch().mockRejectedValueOnce(new TypeError('Network down'));
  renderApp();

  expect(await screen.findByRole('alert')).toHaveTextContent('couldn’t be loaded');
  await userEvent.click(screen.getByRole('button', { name: 'Try again' }));
  expect(await screen.findByRole('heading', { name: 'Countries' })).toBeInTheDocument();
});
