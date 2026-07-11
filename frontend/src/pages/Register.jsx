import { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

import "../css/Register.css";


function Register() {


  const navigate = useNavigate();


  const [formData, setFormData] = useState({

    name: "",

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

        "http://localhost:5000/api/auth/register",

        formData

      );



      alert(response.data.message);


      navigate("/");


    } catch(error) {


      alert(

        error.response?.data?.message ||

        "Registration Failed"

      );


    }


  };



  return (


    <div className="register-container">


      <h2>
        🍽 Create Account
      </h2>



      <form onSubmit={handleSubmit}>


        <input

          type="text"

          name="name"

          placeholder="Enter Name"

          value={formData.name}

          onChange={handleChange}

          required

        />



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

          Register

        </button>


      </form>



      <p>

        Already have an account?{" "}

        <Link to="/">

          Login

        </Link>


      </p>


    </div>


  );

}


export default Register;