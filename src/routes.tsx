import type { RouteObject } from 'react-router';
import Layout from './components/Layout/Layout';
import CountryPage from './pages/CountryPage/CountryPage';
import HomePage from './pages/HomePage/HomePage';
import NotFoundPage from './pages/NotFoundPage/NotFoundPage';

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'country/:code', element: <CountryPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
