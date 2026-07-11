import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Register() {

  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name:"",
    email:"",
    password:""
  });


  const handleChange = (e)=>{
    setFormData({
      ...formData,
      [e.target.name]:e.target.value
    });
  };


  const register = async(e)=>{

    e.preventDefault();

    try{

      const response = await axios.post(
        "https://restaurant-reservation-system-3.onrender.com/api/auth/register",
        formData
      );


      alert(response.data.message);

      navigate("/");


    }
    catch(error){

      console.log(error.response?.data);

      alert(
        error.response?.data?.message || "Registration failed"
      );

    }

  };


  return(

    <div>

      <h2>Register</h2>

      <form onSubmit={register}>

        <input
        name="name"
        placeholder="Name"
        onChange={handleChange}
        />

        <input
        name="email"
        placeholder="Email"
        onChange={handleChange}
        />

        <input
        name="password"
        type="password"
        placeholder="Password"
        onChange={handleChange}
        />


        <button>
          Register
        </button>

      </form>

    </div>

  );

}


export default Register;