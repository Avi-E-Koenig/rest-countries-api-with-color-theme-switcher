import { Link } from 'react-router';
import type { Country } from '../../countries';
import Fact from '../Fact/Fact';
import './CountryCard.css';

interface CountryCardProps {
  country: Country;
  /** Flags on the first screen load right away, the rest when scrolled near. */
  eager: boolean;
}

export default function CountryCard({ country, eager }: CountryCardProps) {
  const { name, alpha3Code, population, region, capital, flags } = country;

  return (
    <article className="country-card">
      <img
        className="country-card__flag"
        src={flags.png}
        srcSet={`${flags.png} 320w, ${flags.png.replace('/w320/', '/w640/')} 640w`}
        sizes="264px"
        width="264"
        height="160"
        alt={`Flag of ${name}`}
        loading={eager ? 'eager' : 'lazy'}
      />
      <div className="country-card__body">
        <h2 className="country-card__name">
          {/* The link's ::after covers the card, so the whole card is clickable with one tab stop. */}
          <Link className="country-card__link" to={`/country/${alpha3Code}`}>
            {name}
          </Link>
        </h2>
        <dl className="country-card__facts">
          <Fact label="Population">{population.toLocaleString('en-US')}</Fact>
          <Fact label="Region">{region}</Fact>
          <Fact label="Capital">{capital ?? 'None'}</Fact>
        </dl>
      </div>
    </article>
  );
}
