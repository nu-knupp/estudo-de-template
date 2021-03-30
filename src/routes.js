import React from 'react';
import { useRoutes } from 'hookrouter';
import Home from './home/home';

const routes = {
  '/': () => <Home />,
};

function Routes() {
  return useRoutes(routes);
};

export default Routes;
