import { useCallback } from 'react';
import { useSearchParams } from 'react-router';
import CountryCard from '../../components/CountryCard/CountryCard';
import RegionFilter from '../../components/RegionFilter/RegionFilter';
import SearchField from '../../components/SearchField/SearchField';
import { filterCountries, regions } from '../../countries';
import { useCountryList } from '../../hooks/useCountryList';
import { usePageTitle } from '../../hooks/usePageTitle';
import './HomePage.css';

/** Two rows of the desktop grid. */
const eagerFlags = 8;

export default function HomePage() {
  const countries = useCountryList();
  const [params, setParams] = useSearchParams();
  usePageTitle();

  // The URL is the state: reloading, sharing or coming Back keeps the results.
  const search = params.get('search') ?? '';
  // A region typed into the URL that doesn't exist counts as no filter.
  const region = regions.find(({ value }) => value === params.get('region'))?.value ?? '';
  const results = filterCountries(countries, search, region);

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
      <h1 className="visually-hidden" tabIndex={-1}>
        Countries
      </h1>
      <div className="home__toolbar" role="search">
        <SearchField value={search} onSearch={handleSearch} />
        <RegionFilter value={region} onChange={(value) => setParam('region', value)} />
      </div>
      {/* Not role="status": the Orca screen reader ignores text changes in that role */}
      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {results.length === 1 ? '1 country' : `${results.length} countries`}
      </p>
      {results.length === 0 && (
        <p className="home__empty">No countries match. Try another name or region.</p>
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
