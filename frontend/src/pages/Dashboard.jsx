import { useNavigate } from "react-router-dom";

import "../css/Dashboard.css";


function Dashboard() {


  const navigate = useNavigate();



  return (


    <div className="dashboard-container">


      <h1>
        🍽 Welcome to Restaurant Reservation System
      </h1>


      <p>
        Book your favourite table easily and manage your reservations.
      </p>



      <div className="card-container">



        <div className="dashboard-card">


          <h3>
            Book Table
          </h3>


          <p>
            Reserve a table according to your preference.
          </p>


          <button
            onClick={() => navigate("/book")}
          >
            Book Now
          </button>


        </div>




        <div className="dashboard-card">


          <h3>
            My Reservations
          </h3>


          <p>
            View and manage your bookings.
          </p>


          <button
            onClick={() => navigate("/my-reservations")}
          >
            View
          </button>


        </div>




      </div>


    </div>


  );

}


export default Dashboard;