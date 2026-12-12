import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { afterEach, beforeEach, expect, test, vi } from 'vitest';
import { mockCountriesFetch } from '../test/fixtures';
import { renderApp } from '../test/renderApp';

beforeEach(() => void mockCountriesFetch());
afterEach(() => vi.restoreAllMocks());

test('leaves focus alone on the first load', async () => {
  renderApp();
  await screen.findByRole('heading', { name: 'Countries' });
  expect(document.body).toHaveFocus();
});

test('a new page gets focus on its heading', async () => {
  renderApp();
  await userEvent.click(await screen.findByRole('link', { name: 'Belgium' }));
  expect(await screen.findByRole('heading', { name: 'Belgium' })).toHaveFocus();
});

test('Back returns focus to the link that was followed', async () => {
  renderApp('/country/BEL');
  await userEvent.click(await screen.findByRole('link', { name: 'France' }));
  await screen.findByRole('heading', { name: 'France' });

  await userEvent.click(screen.getByRole('button', { name: 'Back' }));
  expect(await screen.findByRole('link', { name: 'France' })).toHaveFocus();
});
