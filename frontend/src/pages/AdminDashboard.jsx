import { useEffect, useState } from "react";
import axios from "axios";
import "../css/Dashboard.css";

function AdminDashboard() {

  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    fetchReservations();
  }, []);

  const fetchReservations = async () => {
    try {

      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://restaurant-reservation-system-3.onrender.com/api/reservations",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setReservations(response.data);

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Unable to load reservations"
      );

    }
  };

  const updateStatus = async (id, status) => {

    try {

      const token = localStorage.getItem("token");

      const response = await axios.put(
        `https://restaurant-reservation-system-3.onrender.com/api/reservations/${id}`,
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

      fetchReservations();

    } catch (error) {

      console.log(error);

      alert(
        error.response?.data?.message ||
        "Unable to update reservation"
      );

    }
  };

  return (

    <div className="dashboard-container">

      <h2>Admin Dashboard</h2>

      {reservations.length === 0 ? (

        <h3>No Reservations Found</h3>

      ) : (

        <table className="dashboard-table">

          <thead>

            <tr>

              <th>User</th>

              <th>Email</th>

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

                <td>{reservation.user?.name}</td>

                <td>{reservation.user?.email}</td>

                <td>
                  Table {reservation.table?.tableNumber}
                </td>

                <td>{reservation.reservationDate}</td>

                <td>{reservation.reservationTime}</td>

                <td>{reservation.guests}</td>

                <td>{reservation.status}</td>

                <td>

                  <button
                    onClick={() =>
                      updateStatus(
                        reservation._id,
                        "Booked"
                      )
                    }
                  >
                    Confirm
                  </button>

                  <button
                    style={{ marginLeft: "10px" }}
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

            ))}

          </tbody>

        </table>

      )}

    </div>

  );

}

export default AdminDashboard;