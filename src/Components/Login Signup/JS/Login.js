import React from 'react'
import './login.css'
import axios from 'axios';
import { useState } from 'react';
import PropTypes from 'prop-types';

async function loginUser(credentials) {

    return fetch('http://127.0.0.1:8000/auth/login/', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(credentials)
    })
        .then((response) => {
            response.json().then(data => ({
                data: data,
                status: response.status
            })).then(res => {
                console.log( res.data)
            })
            // const json= JSON.stringify(response)
            // console.log(response.json())
            // const data =  response.json()
            // const information =  data
            // console.log(information)
            // console.log(response.json())
            //console.log(JSON.stringify(response.json()))
            // const data=JSON.stringify(response.json())
        })
}
export default function Amazon_Login({ setToken }) {
    const [username, setUserName] = useState();
    const [password, setPassword] = useState();
    const handleSubmit = async e => {
        e.preventDefault();
        const token = await loginUser({
            username,
            password
        });
        //setToken(token);
    }

    return (
        <div className="login_block_border">
            <div className="login_block">
                <h1>Please Log In</h1>
                <form onSubmit={handleSubmit}>
                    <label>
                        <p>Username</p>
                        <input type="text" onChange={e => setUserName(e.target.value)} />
                    </label>
                    <label>
                        <p>Password</p>
                        <input type="password" onChange={e => setPassword(e.target.value)} />
                    </label>
                    <div>
                        <button type="submit" >Submit</button>
                    </div>
                </form>
            </div>
        </div>
    )
}

Amazon_Login.propTypes = {
    setToken: PropTypes.func.isRequired
}