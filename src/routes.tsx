import type { RouteObject } from 'react-router';
import Layout from './components/Layout/Layout';
import HomePage from './pages/HomePage/HomePage';

export const routes: RouteObject[] = [
  {
    element: <Layout />,
    children: [{ index: true, element: <HomePage /> }],
  },
];
