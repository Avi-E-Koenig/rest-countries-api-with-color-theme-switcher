import { useParams } from 'react-router';
import BackButton from '../../components/BackButton/BackButton';
import BorderCountries from '../../components/BorderCountries/BorderCountries';
import CountryFacts from '../../components/CountryFacts/CountryFacts';
import type { Country } from '../../countries';
import { useCountryList } from '../../hooks/useCountryList';
import { usePageTitle } from '../../hooks/usePageTitle';
import NotFoundPage from '../NotFoundPage/NotFoundPage';
import './CountryPage.css';

export default function CountryPage() {
  const countries = useCountryList();
  const { code } = useParams();
  const country = countries.find(({ alpha3Code }) => alpha3Code === code?.toUpperCase());

  return country ? <CountryDetails country={country} /> : <NotFoundPage />;
}

function CountryDetails({ country }: { country: Country }) {
  usePageTitle(country.name);

  return (
    <div className="country">
      <BackButton />
      <article className="country__content">
        <div className="country__flag-frame">
          <img
            className="country__flag"
            src={country.flags.svg}
            alt={`Flag of ${country.name}`}
            fetchPriority="high"
          />
        </div>
        <div className="country__details">
          <h1 className="country__name" tabIndex={-1}>
            {country.name}
          </h1>
          <CountryFacts country={country} />
          <BorderCountries country={country} />
        </div>
      </article>
    </div>
  );
}
