import React, { Component } from "react";
import axios from "axios";
import Cookies from 'universal-cookie';
export default class Login extends Component {

    constructor(props) {
        super(props);

        this.state = {
            username: "",
            password: "",
            loginErrors: ""
        };

        this.handleSubmit = this.handleSubmit.bind(this);
        this.handleChange = this.handleChange.bind(this);
    }

    handleChange(event) {
        this.setState({
            [event.target.name]: event.target.value
        });
    }

    handleSubmit = (event) => {
        const cookies = new Cookies()
        event.preventDefault();
        const { username, password } = this.state;
        const body = { "username": username, "password": password }
        // console.log(axios.post("http://127.0.0.1:8000/auth/login/",))
        axios
            .post(
                "http://127.0.0.1:8000/auth/login/", {
                "username": username,
                "password": password
            }, { withCredentials: true }
            )
            .then((response) => {
                if (response.status == 200) {
                    const key = response.data["key"]
                    console.log("Login Successful", response.data, "key is", key)
                    cookies.set('token', response.data['key'], {path : '/'})
                }
                else {
                    console.log(response.status, "Login Failed")
                }
            })
            .catch(error => {
                console.log("Login Faile", error);
            });
        event.preventDefault();
    }

    render() {
        return (
            <div>
                <form onSubmit={this.handleSubmit}>
                    <input
                        type="text"
                        name="username"
                        placeholder="username"
                        value={this.state.username}
                        onChange={this.handleChange}
                        required
                    />

                    <input
                        type="password"
                        name="password"
                        placeholder="Password"
                        value={this.state.password}
                        onChange={this.handleChange}
                        required
                    />

                    <button type="submit">Login</button>
                </form>
            </div>
        );
    }
}