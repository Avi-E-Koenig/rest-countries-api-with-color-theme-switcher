import type { Country } from '../../countries';
import Fact from '../Fact/Fact';
import './CountryFacts.css';

/** "Dutch, French, German", or "None" when the data has no entries. */
function listNames(items: { name: string }[] = []) {
  return items.map((item) => item.name).join(', ') || 'None';
}

export default function CountryFacts({ country }: { country: Country }) {
  return (
    <div className="country-facts">
      <dl>
        <Fact label="Native Name">{country.nativeName}</Fact>
        <Fact label="Population">{country.population.toLocaleString('en-US')}</Fact>
        <Fact label="Region">{country.region}</Fact>
        <Fact label="Sub Region">{country.subregion}</Fact>
        <Fact label="Capital">{country.capital ?? 'None'}</Fact>
      </dl>
      <dl>
        <Fact label="Top Level Domain">{country.topLevelDomain.join(', ')}</Fact>
        <Fact label="Currencies">{listNames(country.currencies)}</Fact>
        <Fact label="Languages">{listNames(country.languages)}</Fact>
      </dl>
    </div>
  );
}
