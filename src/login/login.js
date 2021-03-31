import React from 'react';
import { Form, Container, Row } from 'react-bootstrap';
import { A } from 'hookrouter';

function Login() {
    return (
        <Container fluid="lg" style={{
            background: '#A5CEEE',
            width: '30%',
            height: '100%',
            marginTop: '10rem',
            borderRadius: '1rem'
        }}>
            <Row className="justify-content-md-center">
                <Form style={{ margin: '3rem' }}>
                    <Form.Group controlId="formBasicEmail">
                        <Form.Label>Email address</Form.Label>
                        <Form.Control type="email" placeholder="Enter email" />
                        <Form.Text className="text-muted">
                            We'll never share your email with anyone else.
                    </Form.Text>
                    </Form.Group>

                    <Form.Group controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>
                    <Form.Group controlId="formBasicCheckbox">
                        <Form.Check type="checkbox" label="Check me out" />
                    </Form.Group>
                    <A href="/home" className="btn btn-primary active">Entrar</A>
                </Form >
            </Row >
        </Container >
    );
}

export default Login;