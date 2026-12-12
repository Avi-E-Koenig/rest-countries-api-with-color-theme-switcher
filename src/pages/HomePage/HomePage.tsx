import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import CountryCard from '../../components/CountryCard/CountryCard';
import SearchField from '../../components/SearchField/SearchField';
import { searchCountries } from '../../countries';
import { useCountryList } from '../../hooks/useCountryList';
import './HomePage.css';

/** Two rows of the desktop grid. */
const eagerFlags = 8;

export default function HomePage() {
  const countries = useCountryList();
  const [params, setParams] = useSearchParams();

  // The URL is the state: reloading, sharing or coming Back keeps the results.
  const search = params.get('search') ?? '';
  const results = searchCountries(countries, search);

  const setParam = useCallback(
    (name: string, value: string) => {
      setParams(
        (current) => {
          if (value) current.set(name, value);
          else current.delete(name);
          return current;
        },
        // Narrowing the list isn't a new page: no history entry, no jump to the top.
        { replace: true, preventScrollReset: true },
      );
    },
    [setParams],
  );
  const handleSearch = useCallback((query: string) => setParam('search', query), [setParam]);

  return (
    <>
      <h1 className="visually-hidden">Countries</h1>
      <div className="home__toolbar" role="search">
        <div className="home__search">
          <SearchField value={search} onSearch={handleSearch} />
        </div>
      </div>
      <p className="visually-hidden" role="status">
        {results.length === 1 ? '1 country' : `${results.length} countries`}
      </p>
      {results.length === 0 && (
        <p className="home__empty">No countries match your search. Try another name.</p>
      )}
      <ul className="home__grid">
        {results.map((country, index) => (
          <li key={country.alpha3Code}>
            <CountryCard country={country} eager={index < eagerFlags} />
          </li>
        ))}
      </ul>
    </>
  );
}
