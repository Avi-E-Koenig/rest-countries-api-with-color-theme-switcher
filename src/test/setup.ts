import '@testing-library/jest-dom/vitest';
import { cleanup } from '@testing-library/react';
import { afterEach } from 'vitest';
import './systemTheme';

// jsdom has no scrolling; the router's ScrollRestoration calls this.
window.scrollTo = () => {};

// Vitest runs without globals, so Testing Library can't register its own cleanup.
afterEach(cleanup);
