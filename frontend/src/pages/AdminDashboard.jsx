import { useEffect, useState } from "react";
import axios from "axios";
import "../css/AdminDashboard.css";
function AdminDashboard() {

  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    fetchReservations();
  }, []);


  // Get all reservations
  const fetchReservations = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/reservations",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      console.log("Admin API Response:", response.data);

setReservations(response.data);

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Unable to fetch reservations"
      );

    }

  };


  // Update reservation status
  const updateStatus = async (id, status) => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.put(
        `http://localhost:5000/api/reservations/${id}`,
        {
          status: status
        },
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );


      alert(response.data.message);

      // Reload reservations
      fetchReservations();


    } catch (error) {

      alert(
        error.response?.data?.message ||
        "Status update failed"
      );

    }

  };


  return (

    <div className="admin-container">
      <h1>Admin Dashboard</h1>


      <table className="admin-table">
        
        <thead>

          <tr>

            <th>User</th>

            <th>Table</th>

            <th>Date</th>

            <th>Time</th>

            <th>Guests</th>

            <th>Status</th>

            <th>Action</th>

          </tr>

        </thead>



        <tbody>


        {
          reservations.length === 0 ? (

            <tr>

              <td colSpan="7">
                No Reservations Found
              </td>

            </tr>


          ) : (

            reservations.map((reservation)=>(

              <tr key={reservation._id}>


                <td>

                  {reservation.user?.name}

                  <br />

                  {reservation.user?.email}

                </td>



                <td>

                  Table {reservation.table?.tableNumber}

                </td>



                <td>

                  {reservation.reservationDate}

                </td>



                <td>

                  {reservation.reservationTime}

                </td>



                <td>

                  {reservation.guests}

                </td>



                <td>

                  {reservation.status}

                </td>



                <td>


                 <button
className="confirm-btn"
onClick={() =>
updateStatus(
reservation._id,
"Booked"
)
}
>
Confirm
</button>



                  &nbsp;&nbsp;



                  <button
className="cancel-btn"
onClick={() =>
updateStatus(
reservation._id,
"Cancelled"
)
}
>
Cancel
</button>

                </td>


              </tr>

            ))

          )

        }


        </tbody>


      </table>


    </div>

  );

}


export default AdminDashboard;