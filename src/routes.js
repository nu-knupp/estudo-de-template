import React from 'react';
import { useRoutes } from 'hookrouter';
import Home from './home/home';
import Login from './login/login';
import Cadastrar from './cadastrar/cadastrar';
import Listar from './listar/listar';

const routes = {
  '/': () => <Login />,
  '/home': () => <Home />,
  '/listar': () => <Listar />,
  '/cadastrar': () => <Cadastrar />,
};

function Routes() {
  return useRoutes(routes);
};

export default Routes;
