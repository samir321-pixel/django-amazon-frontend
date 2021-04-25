import React from 'react'
import './login.css'
import { useHistory } from "react-router-dom";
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
        // .then((response) => {
        //     response.json().then(data => ({
        //         data: data,
        //     })).then(res => {
        //         const key=res.data.key
        //         console.log(res.data, key)
        //     })
        // })
        .then(data => data.json().then(data => ({
            data: data,
            status: data.status,
        })).then(res => {
            const key = res.data.key
            const login_data = [key, data.status]
            return login_data
        }))
}

export default function Amazon_Login({ setToken }) {
    const [username, setUserName] = useState();
    const [password, setPassword] = useState();
    let { history } = this.props
    const handleSubmit = async e => {
        e.preventDefault();
        const token = await loginUser({
            username,
            password
        });
        console.log("set token is", token[0])
        if (token[1] == 200) {
            history.push("/");
            console.log("Login Successfull")
        }
        else {

            console.log("login Failed")
        }
        setToken(token[0]);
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