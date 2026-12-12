import { useOutletContext } from 'react-router';
import type { Country } from '../countries';

/** The loaded countries, for pages rendered inside Layout's outlet. */
export function useCountryList() {
  return useOutletContext<Country[]>();
}
