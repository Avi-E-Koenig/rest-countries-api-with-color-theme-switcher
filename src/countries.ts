/** The fields of a data.json record this app uses. Some territories have no capital, currency or borders. */
export interface Country {
  name: string;
  nativeName: string;
  alpha3Code: string;
  population: number;
  region: string;
  subregion: string;
  capital?: string;
  topLevelDomain: string[];
  currencies?: { name: string }[];
  languages: { name: string }[];
  /** alpha3Codes of the neighbours */
  borders?: string[];
  flags: { svg: string; png: string };
}

/** The design's filter options; `value` is the name data.json uses. */
export const regions = [
  { value: 'Africa', label: 'Africa' },
  { value: 'Americas', label: 'America' },
  { value: 'Asia', label: 'Asia' },
  { value: 'Europe', label: 'Europe' },
  { value: 'Oceania', label: 'Oceania' },
];

export async function fetchCountries(signal: AbortSignal): Promise<Country[]> {
  const response = await fetch('/data.json', { signal });
  if (!response.ok) throw new Error(`Loading the countries failed: ${response.status}`);
  return response.json();
}

/** Lower case without accents, so "aland" finds "Åland" and "reunion" finds "Réunion". */
function fold(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

/** An empty query or region keeps every country. */
export function filterCountries(countries: Country[], query: string, region: string): Country[] {
  const needle = fold(query.trim());
  return countries.filter(
    (country) => (!region || country.region === region) && fold(country.name).includes(needle),
  );
}
