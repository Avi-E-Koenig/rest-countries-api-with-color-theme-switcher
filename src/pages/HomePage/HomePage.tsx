import { useCountryList } from '../../hooks/useCountryList';

export default function HomePage() {
  const countries = useCountryList();

  return (
    <>
      <h1 className="visually-hidden">Countries</h1>
      <ul>
        {countries.map((country) => (
          <li key={country.alpha3Code}>{country.name}</li>
        ))}
      </ul>
    </>
  );
}
