import React from 'react'
import './login.css'
import { Form, Button, FormGroup, FormControl, ControlLabel } from "react-bootstrap";
function Amazon_Login(props) {
    return (
        <div className="login_block_border">
            <div className="login_block">
                <Form>
                    <Form.Group controlId="formBasicEmail">
                        <Form.Label>UserName</Form.Label>
                        <br/>
                        <Form.Control type="email" placeholder="Enter username" />
                        <Form.Text className="text-muted">
                        </Form.Text>
                    </Form.Group>
                    <br/>
                    <Form.Group controlId="formBasicPassword">
                        <Form.Label>Password</Form.Label>
                        <br/>
                        <Form.Control type="password" placeholder="Password" />
                    </Form.Group>
                    <br/>
                    <Button variant="primary" type="submit">
                        Submit
                </Button>
                </Form>
            </div>
        </div>
    )
}

export default Amazon_Login;


