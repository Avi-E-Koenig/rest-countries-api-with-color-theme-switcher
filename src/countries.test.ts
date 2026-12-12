import { expect, test } from 'vitest';
import { searchCountries } from './countries';
import { countries } from './test/fixtures';

const names = (query: string) => searchCountries(countries, query).map((country) => country.name);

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
  expect(searchCountries(countries, ' ')).toEqual(countries);
});
