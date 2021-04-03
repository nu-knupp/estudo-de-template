import React from 'react';
import * as S from './styles'
import { Table, Container, Pagination, Button } from 'react-bootstrap';
import NavBar from '../nav/nav';

function Listar() {
    let active = 2;
    let items = [];
    for (let number = 1; number <= 3; number++) {
        items.push(
            <Pagination.Item key={number} active={number === active}>
                {number}
            </Pagination.Item>,
        );
    }
    return (
        <>
            <NavBar />
            <Container>
                <S.Titulo>
                    <h5>Lista de Cadastro</h5>
                </S.Titulo>
                <S.Button>
                    <Button href="/cadastrar"
                        className="btn btn-primary active"
                    >
                        Cadastrar
                </Button>
                </S.Button>
            </Container>
            <S.Container>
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
            </S.Container>
            <S.Pagination>
                <Pagination size="sm">
                    <Pagination.First />
                    <Pagination.Prev />
                    {items}
                    <Pagination.Next />
                    <Pagination.Last />
                </Pagination>
            </S.Pagination>
        </>
    );
}

export default Listar;