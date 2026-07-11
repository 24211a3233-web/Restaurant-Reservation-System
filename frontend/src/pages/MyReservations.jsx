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
        "https://restaurant-reservation-system-3.onrender.com/api/reservations/my",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReservations(response.data);

    } catch (error) {
      console.log(error);
      alert("Unable to load reservations");
    }
  };

  const cancelReservation = async (id) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this reservation?"
    );

    if (!confirmCancel) return;

    try {

      const token = localStorage.getItem("token");

      const response = await axios.delete(
        `https://restaurant-reservation-system-3.onrender.com/api/reservations/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message);

      fetchReservations();

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Cancellation Failed"
      );
    }
  };

  return (
    <div className="reservation-container">

      <h2>📅 My Reservations</h2>

      {reservations.length === 0 ? (

        <h3>No Reservations Found</h3>

      ) : (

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

            {reservations.map((reservation) => (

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

                  {reservation.status === "Booked" ? (

                    <button
                      onClick={() =>
                        cancelReservation(reservation._id)
                      }
                    >
                      Cancel
                    </button>

                  ) : (

                    <span>-</span>

                  )}

                </td>

              </tr>

            ))}

          </tbody>

        </table>

      )}

    </div>
  );
}

export default MyReservations;