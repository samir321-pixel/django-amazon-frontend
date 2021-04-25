import logo from './logo.svg';
import React, { useState } from 'react';
import './App.css';
import Login from "./Components/Login Signup/JS/Login";
import Home from "./Components/Home/Home"
import {
  BrowserRouter as Router,
  Switch,
  Route,
} from "react-router-dom";
function App() {
  const [token, setToken] = useState();
  if (!token) {
    console.log("IN app js set token found", setToken)
    return <Login setToken={setToken} />
  }
  return (
    <Router>
      <Switch>
        <Route path="/" exact component={Home}></Route>
        <Route path="/amazon_login" exact component={Login}></Route>
      </Switch>
    </Router>
  );
}

export default App;
