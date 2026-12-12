import { expect, test } from 'vitest';
import { filterCountries } from './countries';
import { countries } from './test/fixtures';

const names = (query: string, region = '') =>
  filterCountries(countries, query, region).map((country) => country.name);

test.each([
  ['part of a name', 'bel', ['Belgium']],
  ['any case, with spaces around it', '  FRANCE ', ['France']],
  ['plain letters for accented ones', 'aland', ['Åland Islands']],
  ['accented letters for plain ones', 'frânce', ['France']],
  ['no match', 'zz', []],
])('search matches %s', (_case, query, expected) => {
  expect(names(query)).toEqual(expected);
});

test('an empty search keeps every country', () => {
  expect(filterCountries(countries, ' ', '')).toEqual(countries);
});

test('a region keeps its own countries, and combines with a search', () => {
  expect(names('', 'Americas')).toEqual(['Brazil']);
  expect(names('b', 'Europe')).toEqual(['Belgium']);
});
