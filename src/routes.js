import React from 'react';
import { useRoutes } from 'hookrouter';
import Home from './home/home';
import Login from './login/login';
import Cadastrar from './cadastrar/cadastrar';

const routes = {
  '/': () => <Login />,
  '/home': () => <Home />,
  '/cadastrar': () => <Cadastrar />,
};

function Routes() {
  return useRoutes(routes);
};

export default Routes;
