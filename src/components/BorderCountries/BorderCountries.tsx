import { Link } from 'react-router';
import type { Country } from '../../countries';
import { useCountryList } from '../../hooks/useCountryList';
import './BorderCountries.css';

export default function BorderCountries({ country }: { country: Country }) {
  const countries = useCountryList();
  const neighbours = countries.filter(({ alpha3Code }) => country.borders?.includes(alpha3Code));

  return (
    <section className="borders">
      <h2 className="borders__title">Border Countries:</h2>
      {neighbours.length === 0 ? (
        <p className="borders__none">None</p>
      ) : (
        <ul className="borders__list">
          {neighbours.map(({ alpha3Code, name }) => (
            <li key={alpha3Code}>
              <Link className="borders__link" to={`/country/${alpha3Code}`}>
                {name}
              </Link>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
