import { Link } from 'react-router';
import { usePageTitle } from '../../hooks/usePageTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
  usePageTitle('Page not found');

  return (
    <div className="not-found">
      <h1 className="not-found__title" tabIndex={-1}>
        Page not found
      </h1>
      <p>There is no country or page at this address.</p>
      <Link className="not-found__link" to="/">
        See all countries
      </Link>
    </div>
  );
}
