import React from 'react';
import { Button, Form, FormControl, Nav, Navbar, NavDropdown } from 'react-bootstrap';

function NavBar() {
    return (
        <Navbar bg="light" expand="lg">
            <Navbar.Brand href="/home">React-Bootstrap</Navbar.Brand>
            <Navbar.Toggle aria-controls="basic-navbar-nav" />
            <Navbar.Collapse id="basic-navbar-nav">
                <Nav className="mr-auto">
                    <Nav.Link href="#home">Link</Nav.Link>
                    <NavDropdown title="Cadastrar" id="basic-nav-dropdown">
                        <NavDropdown.Item href="/cadastrar">Cadastrar 1</NavDropdown.Item>
                        <NavDropdown.Item href="/cadastrar">Cadastrar 2</NavDropdown.Item>
                        <NavDropdown.Item href="/cadastrar">Cadastrar 3</NavDropdown.Item>
                        <NavDropdown.Divider />
                        <NavDropdown.Item href="/">Sair</NavDropdown.Item>
                    </NavDropdown>
                </Nav>
                <Form inline>
                    <FormControl type="text" placeholder="Search" className="mr-sm-2" />
                    <Button variant="outline-success">Buscar</Button>
                </Form>
            </Navbar.Collapse>
        </Navbar>
    );
}

export default NavBar;