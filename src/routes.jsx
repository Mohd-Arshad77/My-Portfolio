import { createBrowserRouter } from 'react-router-dom';
import Home from '@pages/Home';
import ProjectDetails from '@pages/ProjectDetails';
import NotFound from '@pages/NotFound';

/**
 * Centralized route configuration using React Router v6 createBrowserRouter.
 */
const router = createBrowserRouter([
  {
    path: '/',
    element: <Home />,
    errorElement: <NotFound />,
  },
  {
    path: '/projects/:slug',
    element: <ProjectDetails />,
  },
  {
    path: '*',
    element: <NotFound />,
  },
]);

export default router;
