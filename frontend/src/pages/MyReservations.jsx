import { useEffect, useState } from "react";
import axios from "axios";
import "../css/MyReservations.css";

function MyReservations() {

  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/reservations/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReservations(response.data);

    } catch (error) {
      console.log(error);
    }
  };

  const cancelReservation = async (id) => {
    try {

      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `http://localhost:5000/api/reservations/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message);

      fetchReservations();

    } catch (error) {
      alert(error.response?.data?.message || "Cancellation Failed");
    }
  };

  return (

<div className="reservation-container">


<h2>
📋 My Reservations
</h2>



<table className="reservation-table">


<thead>

<tr>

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

<td colSpan="6">

No Reservations Found

</td>

</tr>


) : (


reservations.map((reservation)=>(


<tr key={reservation._id}>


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

className="cancel-btn"

onClick={() =>
cancelReservation(reservation._id)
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

export default MyReservations;