import React from 'react';
import * as S from './styles'
import {
    Button,
    ButtonGroup,
    Dropdown,
    Form,
    FormControl,
    Nav,
    Navbar,
    NavDropdown
} from 'react-bootstrap';

function NavBar() {
    return (
        <S.Navbar>
            <Navbar expand="lg">
                <Navbar.Brand href="/home">React-Bootstrap</Navbar.Brand>
                <Navbar.Toggle aria-controls="basic-navbar-nav" />
                <Navbar.Collapse id="basic-navbar-nav">
                    <Nav className="mr-auto">
                        <Nav.Link href="#home">Link</Nav.Link>
                        <NavDropdown title="Lista de Cadastrados" id="basic-nav-dropdown">
                            <S.DropdownMenu>
                                <NavDropdown.Item href="/listar">Lista</NavDropdown.Item>
                                <NavDropdown.Item href="/listar">Lista</NavDropdown.Item>
                                <NavDropdown.Item href="/listar">Lista</NavDropdown.Item>
                                <S.DropdownDivider>
                                    <NavDropdown.Divider />
                                </S.DropdownDivider>
                                <NavDropdown.Item href="/">Sair</NavDropdown.Item>
                            </S.DropdownMenu>
                        </NavDropdown>
                    </Nav>
                    <Form inline>
                        <Dropdown as={ButtonGroup} className="mr-sm-2">
                            <Button variant="info">Lista de Cadastrados</Button>
                            <Dropdown.Toggle split variant="info" id="dropdown-custom-2" />
                            <Dropdown.Menu style={{ background: '#DEEAF3' }}>
                                <Dropdown.Item href="/listar" eventKey="1">Lista</Dropdown.Item>
                                <Dropdown.Item href="/listar" eventKey="2">Lista</Dropdown.Item>
                                <Dropdown.Item href="/listar" eventKey="3">Lista</Dropdown.Item>
                                <S.DropdownDivider>
                                    <Dropdown.Divider />
                                </S.DropdownDivider>
                                <Dropdown.Item href="/" eventKey="4">Sair</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                        <FormControl type="text" placeholder="Search" className="mr-sm-2" />
                        <Button variant="outline-primary">Buscar</Button>
                    </Form>
                </Navbar.Collapse>
            </Navbar>
        </S.Navbar>
    );
}

export default NavBar;