import { act, renderHook, waitFor } from '@testing-library/react';
import { afterEach, expect, test, vi } from 'vitest';
import { countries, mockCountriesFetch } from '../test/fixtures';
import { useCountries } from './useCountries';

afterEach(() => vi.restoreAllMocks());

test('goes from loading to the fetched countries', async () => {
  const fetchMock = mockCountriesFetch();
  const { result } = renderHook(() => useCountries());

  expect(result.current.state).toEqual({ status: 'loading' });
  await waitFor(() => expect(result.current.state).toEqual({ status: 'ready', countries }));
  expect(fetchMock).toHaveBeenCalledOnce();
});

test('reports a failed response, then loads on retry', async () => {
  const fetchMock = mockCountriesFetch();
  fetchMock.mockResolvedValueOnce(new Response(null, { status: 500 }));
  const { result } = renderHook(() => useCountries());

  await waitFor(() => expect(result.current.state.status).toBe('error'));

  act(() => result.current.retry());
  expect(result.current.state.status).toBe('loading');
  await waitFor(() => expect(result.current.state).toEqual({ status: 'ready', countries }));
  expect(fetchMock).toHaveBeenCalledTimes(2);
});

test('treats a body that is not JSON as a failure', async () => {
  mockCountriesFetch().mockResolvedValueOnce(new Response('<!doctype html>'));
  const { result } = renderHook(() => useCountries());

  await waitFor(() => expect(result.current.state.status).toBe('error'));
});
