import { useState, useContext }
from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

import {
  AuthContext
} from "../context/AuthContext";

const Login = () => {

  const navigate = useNavigate();

  const { login } =
    useContext(AuthContext);

  const [formData, setFormData] =
    useState({
      email:"",
      password:"",
    });

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]:
      e.target.value,
    });
  };

  const handleSubmit = (e) => {

    e.preventDefault();

    const fakeUser = {
      name:"Guna Sekhar",
      email:formData.email,
    };

    login(fakeUser);

    alert("Login Successful");

    navigate("/");
  };

  return (

    <div className="auth-container">

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <h1>TaskFlow Login</h1>

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Enter Password"
          onChange={handleChange}
        />

        <button
          className="btn"
          type="submit"
        >
          Login
        </button>

        <p
          style={{
            textAlign:"center"
          }}
        >

          New User?

          <Link
            to="/register"
            style={{
              color:"#38bdf8",
              marginLeft:"5px",
            }}
          >
            Register
          </Link>

        </p>

      </form>

    </div>
  );
};

export default Login;