import { Link, useNavigate } from "react-router-dom";
import "../css/Navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/");
  };


  return (

    <nav className="navbar">

      <Link 
        to="/dashboard"
        style={{color:"white", margin:"10px"}}
      >
        Dashboard
      </Link>


      <Link 
        to="/book"
        style={{color:"white", margin:"10px"}}
      >
        Book Table
      </Link>


      <Link 
        to="/my-reservations"
        style={{color:"white", margin:"10px"}}
      >
        My Reservations
      </Link>


      <Link 
        to="/admin"
        style={{color:"white", margin:"10px"}}
      >
        Admin Dashboard
      </Link>


      <button 
className="logout-btn"
onClick={logout}
>
Logout
</button>


    </nav>

  );

}

export default Navbar;