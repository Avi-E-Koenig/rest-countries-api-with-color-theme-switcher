import { screen, waitFor } from '@testing-library/react';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { mockCountriesFetch } from '../../test/fixtures';
import { renderApp } from '../../test/renderApp';

beforeEach(() => void mockCountriesFetch());
afterEach(() => vi.restoreAllMocks());

test('an unknown address says so and links home', async () => {
  renderApp('/nowhere/at/all');
  expect(await screen.findByRole('heading', { name: 'Page not found' })).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'See all countries' })).toHaveAttribute('href', '/');
  await waitFor(() => expect(document.title).toBe('Page not found | Where in the world?'));
});
