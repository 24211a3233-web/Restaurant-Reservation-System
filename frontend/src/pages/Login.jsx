import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import "../css/Login.css";


function Login() {

  const navigate = useNavigate();


  const [formData, setFormData] = useState({

    email: "",
    password: ""

  });


  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value

    });

  };



  const handleSubmit = async (e) => {

    e.preventDefault();


    try {


      const response = await axios.post(

        "http://localhost:5000/api/auth/login",

        formData

      );


      // Save JWT Token

      localStorage.setItem(
 "token",
 response.data.token
);


localStorage.setItem(
 "role",
 response.data.role
);


      alert(response.data.message);


      navigate("/dashboard");


    } catch (error) {


      alert(

        error.response?.data?.message ||

        "Login Failed"

      );


    }


  };



  return (

    <div className="login-container">


      <h2>
        🍽 Restaurant Login
      </h2>



      <form onSubmit={handleSubmit}>


        <input

          type="email"

          name="email"

          placeholder="Enter Email"

          value={formData.email}

          onChange={handleChange}

          required

        />



        <input

          type="password"

          name="password"

          placeholder="Enter Password"

          value={formData.password}

          onChange={handleChange}

          required

        />



        <button type="submit">

          Login

        </button>


      </form>



      <p>

        New user?{" "}

        <Link to="/register">

          Register

        </Link>


      </p>


    </div>

  );

}


export default Login;