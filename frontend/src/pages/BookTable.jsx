import { useEffect, useState } from "react";
import axios from "axios";
import "../css/BookTable.css";

function BookTable() {
  const [tables, setTables] = useState([]);

  const [formData, setFormData] = useState({
    tableId: "",
    reservationDate: "",
    reservationTime: "",
    guests: ""
  });

  useEffect(() => {
    fetchTables();
  }, []);

  const fetchTables = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "https://restaurant-reservation-system-3.onrender.com/api/tables/available",
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      setTables(response.data);
    } catch (error) {
      console.log(error);
      alert("Unable to load tables");
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (formData.tableId === "") {
      alert("Please select a table");
      return;
    }

    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "https://restaurant-reservation-system-3.onrender.com/api/reservations",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`
          }
        }
      );

      alert(response.data.message);

      setFormData({
        tableId: "",
        reservationDate: "",
        reservationTime: "",
        guests: ""
      });

      fetchTables();

    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
        "Booking Failed"
      );
    }
  };

  return (
    <div className="book-container">

      <h2>🍽 Book Your Table</h2>

      <div className="table-container">

        {tables.length === 0 ? (
          <h3>No Tables Available</h3>
        ) : (
          tables.map((table) => (
            <div className="table-card" key={table._id}>

              <h3>Table {table.tableNumber}</h3>

              <p>
                Capacity: {table.capacity} People
              </p>

              <button
                onClick={() =>
                  setFormData({
                    ...formData,
                    tableId: table._id
                  })
                }
              >
                Select Table
              </button>

            </div>
          ))
        )}

      </div>

      <div className="booking-form">

        <h3>Reservation Details</h3>

        <form onSubmit={handleSubmit}>

          <input
            type="date"
            name="reservationDate"
            value={formData.reservationDate}
            onChange={handleChange}
            required
          />

          <input
            type="time"
            name="reservationTime"
            value={formData.reservationTime}
            onChange={handleChange}
            required
          />

          <input
            type="number"
            name="guests"
            placeholder="Number of Guests"
            value={formData.guests}
            onChange={handleChange}
            required
          />

          <br />

          <button type="submit">
            Book Reservation
          </button>

        </form>

      </div>

    </div>
  );
}

export default BookTable;