import React, { useState } from 'react';
import * as S from './styles'
import {
    Form,
    Container,
    Col,
    Modal,
    Button,
    Alert,
} from 'react-bootstrap';
import NavBar from '../nav/nav';

function Cadastrar() {
    const [show, setShow] = useState(false);
    const [showAlert, setShowAlert] = useState(false);

    function handleShow() {
        setShowAlert(true);
        setShow(true);
    }



    return (
        <>
            <NavBar />
            <Alert
                variant="success"
                show={showAlert}
                onClose={() => setShowAlert(false)} dismissible
            >
                Cadastrado com sucesso!
            </Alert>
            <S.Container>
                <Container>
                    <S.Form>
                        <Form>
                            <S.Titulo>
                                <h1 className="text-center">Cadastrar</h1>
                            </S.Titulo>
                            <Form.Row>
                                <Form.Group as={Col} controlId="formGridEmail">
                                    <Form.Label>Email</Form.Label>
                                    <Form.Control type="email" placeholder="Enter email" />
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridPassword">
                                    <Form.Label>Password</Form.Label>
                                    <Form.Control type="password" placeholder="Password" />
                                </Form.Group>
                            </Form.Row>

                            <Form.Group controlId="formGridAddress1">
                                <Form.Label>Address</Form.Label>
                                <Form.Control placeholder="1234 Main St" />
                            </Form.Group>

                            <Form.Group controlId="formGridAddress2">
                                <Form.Label>Address 2</Form.Label>
                                <Form.Control placeholder="Apartment, studio, or floor" />
                            </Form.Group>

                            <Form.Row>
                                <Form.Group as={Col} controlId="formGridCity">
                                    <Form.Label>City</Form.Label>
                                    <Form.Control />
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridState">
                                    <Form.Label>State</Form.Label>
                                    <Form.Control as="select" defaultValue="Choose...">
                                        <option>Choose...</option>
                                        <option>...</option>
                                    </Form.Control>
                                </Form.Group>

                                <Form.Group as={Col} controlId="formGridZip">
                                    <Form.Label>Zip</Form.Label>
                                    <Form.Control />
                                </Form.Group>
                            </Form.Row>

                            <Form.Group id="formGridCheckbox">
                                <Form.Check type="checkbox" label="Check me out" />
                            </Form.Group>
                            <S.Button>
                                <Button
                                    className="btn btn-primary active"
                                    onClick={handleShow}
                                >
                                    Salvar
                                </Button>
                                <Button href="/listar"
                                    className="btn btn-primary active second"
                                >
                                    Voltar
                            </Button>
                            </S.Button>
                        </Form>
                    </S.Form>
                    <Modal
                        show={show}
                        onHide={() => setShow(false)}
                        backdrop="static"
                        keyboard={false}
                    >
                        <Modal.Header closeButton>
                            <Modal.Title>Cadastro Salvo</Modal.Title>
                        </Modal.Header>
                        <Modal.Body>
                            O cadastro foi salvo com sucesso!
                        </Modal.Body>
                        <Modal.Footer>
                            <Button variant="outline-success" onClick={() => setShow(false)}>
                                Continuar
                            </Button>
                        </Modal.Footer>
                    </Modal>
                </Container >
            </S.Container>
        </>
    );
}

export default Cadastrar;