import { Outlet, ScrollRestoration } from 'react-router';
import { useCountries } from '../../hooks/useCountries';
import { useFocusOnNavigation } from '../../hooks/useFocusOnNavigation';
import Header from '../Header/Header';
import './Layout.css';

/** The frame around every page. It loads the data once and hands it to the pages through the outlet. */
export default function Layout() {
  const { state, retry } = useCountries();
  useFocusOnNavigation();

  return (
    <>
      <Header />
      <main className="layout__main container">
        {state.status === 'loading' && (
          <p className="layout__message" role="status">
            Loading countries…
          </p>
        )}
        {state.status === 'error' && (
          <div className="layout__message" role="alert">
            <p>The countries couldn’t be loaded.</p>
            <button className="layout__retry" type="button" onClick={retry}>
              Try again
            </button>
          </div>
        )}
        {state.status === 'ready' && <Outlet context={state.countries} />}
      </main>
      <ScrollRestoration />
    </>
  );
}
