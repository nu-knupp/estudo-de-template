import React, { useState } from 'react';
import {
  Jumbotron,
  Button,
  Navbar,
  Nav,
  NavDropdown,
  Form,
  FormControl,
  Table,
  Container,
  Alert
} from 'react-bootstrap';
import { A } from 'hookrouter';
import NavBar from '../nav/nav';

function Home() {
  const [show, setShow] = useState(true)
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
          <A href="/" className="btn btn-light">Sair</A>
        </p>
      </Jumbotron>
      <Container>
        <Table responsive="sm">
          <thead>
            <tr>
              <th>#</th>
              <th>First Name</th>
              <th>Last Name</th>
              <th>Username</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>1</td>
              <td>Mark</td>
              <td>Otto</td>
              <td>@mdo</td>
            </tr>
            <tr>
              <td>2</td>
              <td>Jacob</td>
              <td>Thornton</td>
              <td>@fat</td>
            </tr>
            <tr>
              <td>3</td>
              <td colSpan="2">Larry the Bird</td>
              <td>@twitter</td>
            </tr>
          </tbody>
        </Table>
      </Container>
    </>
  );
}

export default Home;
