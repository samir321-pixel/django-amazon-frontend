import logo from './logo.svg';
import React from "react";
import './App.css';
import Login from "./Components/Login Signup/JS/Login";
import {
  BrowserRouter as Router,
  Switch,
  Route,
  // Link
} from "react-router-dom";
function App() {
  return (
    <Router>
        <Switch>
          <Route path ="/amazon_login" exact component={Login}></Route>
        </Switch>
    </Router>
  );
}

export default App;
