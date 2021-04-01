import React from 'react';
import { Jumbotron, Button } from 'react-bootstrap';
import NavBar from '../nav/nav';

function Home() {
  return (
    <>
      <NavBar />
      <Jumbotron>
        <h1>Saudações!</h1>
        <p>
          This is a simple hero unit, a simple jumbotron-style component for calling
          extra attention to featured content or information.
      </p>
        <p>
          <Button href="/" className="btn btn-light">Sair</Button>
        </p>
      </Jumbotron>
    </>
  );
}

export default Home;
