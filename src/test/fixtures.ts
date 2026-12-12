import { vi } from 'vitest';
import type { Country } from '../countries';

function country(
  overrides: Partial<Country> & Pick<Country, 'name' | 'alpha3Code' | 'region'>,
): Country {
  return {
    nativeName: overrides.name,
    population: 1000,
    subregion: `${overrides.region} subregion`,
    topLevelDomain: ['.xx'],
    languages: [{ name: 'English' }],
    flags: { svg: 'https://flagcdn.com/xx.svg', png: 'https://flagcdn.com/w320/xx.png' },
    ...overrides,
  };
}

/** A small stand-in for data.json: neighbours, an accented name, and a record with gaps. */
export const countries: Country[] = [
  country({ name: 'Åland Islands', alpha3Code: 'ALA', region: 'Europe', capital: 'Mariehamn' }),
  country({ name: 'Antarctica', alpha3Code: 'ATA', region: 'Polar' }),
  country({
    name: 'Belgium',
    nativeName: 'België',
    alpha3Code: 'BEL',
    region: 'Europe',
    subregion: 'Western Europe',
    capital: 'Brussels',
    population: 11858610,
    topLevelDomain: ['.be'],
    currencies: [{ name: 'Euro' }],
    languages: [{ name: 'Dutch' }, { name: 'French' }, { name: 'German' }],
    borders: ['FRA'],
  }),
  country({
    name: 'Brazil',
    alpha3Code: 'BRA',
    region: 'Americas',
    capital: 'Brasília',
    currencies: [{ name: 'Brazilian real' }],
  }),
  country({
    name: 'France',
    alpha3Code: 'FRA',
    region: 'Europe',
    capital: 'Paris',
    currencies: [{ name: 'Euro' }],
    borders: ['BEL'],
  }),
];

/** Answers every fetch with the fixture countries. */
export function mockCountriesFetch() {
  return vi.spyOn(globalThis, 'fetch').mockImplementation(async () => Response.json(countries));
}
