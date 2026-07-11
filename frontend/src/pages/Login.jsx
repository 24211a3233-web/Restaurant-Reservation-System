import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";


function Login(){

const navigate = useNavigate();


const [formData,setFormData]=useState({

email:"",
password:""

});


const handleChange=(e)=>{

setFormData({

...formData,

[e.target.name]:e.target.value

});

};



const login=async(e)=>{

e.preventDefault();


try{


const response=await axios.post(

"https://restaurant-reservation-system-3.onrender.com/api/auth/login",

formData

);



localStorage.setItem(
"token",
response.data.token
);


localStorage.setItem(
"role",
response.data.role
);



if(response.data.role==="admin"){

navigate("/admin");

}

else{

navigate("/dashboard");

}



}

catch(error){

console.log(error);

alert(
error.response?.data?.message || 
"Login failed"
);

}


};



return(

<div>

<h2>Login</h2>


<form onSubmit={login}>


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

Login

</button>


</form>


</div>

);


}


export default Login;