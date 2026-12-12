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

export async function fetchCountries(signal: AbortSignal): Promise<Country[]> {
  const response = await fetch('/data.json', { signal });
  if (!response.ok) throw new Error(`Loading the countries failed: ${response.status}`);
  return response.json();
}

/** Lower case without accents, so "aland" finds "Åland" and "reunion" finds "Réunion". */
function fold(text: string) {
  return text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
}

export function searchCountries(countries: Country[], query: string): Country[] {
  const needle = fold(query.trim());
  return countries.filter((country) => fold(country.name).includes(needle));
}
