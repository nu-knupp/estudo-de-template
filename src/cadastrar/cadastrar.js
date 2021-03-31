import React, { useState } from 'react';
import {
    Form,
    Container,
    Col,
    Jumbotron,
    Modal,
    Button,
    Alert,
} from 'react-bootstrap';
import { A } from 'hookrouter';
import NavBar from '../nav/nav';

function Cadastrar() {
    const [show, setShow] = useState(false);
    const handleClose = () => setShow(false);
    const handleShow = () => setShow(true);
    return (
        <>
            <NavBar />
            <Container style={{
                background: '#DEEAF3',
                borderRadius: '1rem',
                marginTop: '1.5rem'
            }}>
                <Form style={{ padding: '2rem' }}>
                    <h1 className="text-center" style={{ marginBottom: '3rem' }}>Cadastrar</h1>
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

                    <Button
                        className="btn btn-primary active"
                        onClick={handleShow}
                    >
                        Salvar
                    </Button>
                    <A href="/home"
                        className="btn btn-primary active"
                        style={{ marginLeft: '0.5rem' }}
                    >
                        Voltar
                    </A>
                </Form>
                <Modal
                    show={show}
                    onHide={handleClose}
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
                        <Button variant="outline-success" onClick={handleClose}>
                            Continuar
                        </Button>
                    </Modal.Footer>
                </Modal>
            </Container>
        </>
    );
}

export default Cadastrar;