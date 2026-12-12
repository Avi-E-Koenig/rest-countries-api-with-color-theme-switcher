import { useEffect, useState } from 'react';
import { fetchCountries, type Country } from '../countries';

type CountriesState =
  { status: 'loading' } | { status: 'error' } | { status: 'ready'; countries: Country[] };

/** Loads the country data once; `retry` starts over after a failure. */
export function useCountries() {
  const [state, setState] = useState<CountriesState>({ status: 'loading' });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    fetchCountries(controller.signal).then(
      (countries) => setState({ status: 'ready', countries }),
      () => {
        // An abort is our own cleanup, not a failure the user should see.
        if (!controller.signal.aborted) setState({ status: 'error' });
      },
    );
    return () => controller.abort();
  }, [attempt]);

  function retry() {
    setState({ status: 'loading' });
    setAttempt((current) => current + 1);
  }

  return { state, retry };
}
