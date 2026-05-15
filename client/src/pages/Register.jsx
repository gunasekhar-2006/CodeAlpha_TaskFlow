import { useState }
from "react";

import {
  Link,
  useNavigate
} from "react-router-dom";

const Register = () => {

  const navigate = useNavigate();

  const [formData, setFormData] =
    useState({
      name:"",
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

    alert(
      "Registration Successful"
    );

    navigate("/login");
  };

  return (

    <div className="auth-container">

      <form
        className="auth-form"
        onSubmit={handleSubmit}
      >

        <h1>TaskFlow Register</h1>

        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          onChange={handleChange}
        />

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
          Register
        </button>

        <p
          style={{
            textAlign:"center"
          }}
        >

          Already have account?

          <Link
            to="/login"
            style={{
              color:"#38bdf8",
              marginLeft:"5px",
            }}
          >
            Login
          </Link>

        </p>

      </form>

    </div>
  );
};

export default Register;