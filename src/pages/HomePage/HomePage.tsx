import CountryCard from '../../components/CountryCard/CountryCard';
import { useCountryList } from '../../hooks/useCountryList';
import './HomePage.css';

/** Two rows of the desktop grid. */
const eagerFlags = 8;

export default function HomePage() {
  const countries = useCountryList();

  return (
    <>
      <h1 className="visually-hidden">Countries</h1>
      <ul className="home__grid">
        {countries.map((country, index) => (
          <li key={country.alpha3Code}>
            <CountryCard country={country} eager={index < eagerFlags} />
          </li>
        ))}
      </ul>
    </>
  );
}
