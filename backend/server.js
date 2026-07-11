const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

const connectDB = require("./config/db");

dotenv.config();

connectDB();

const app = express();


app.use(cors());

app.use(express.json());


const authRoutes = require("./routes/authRoutes");
const tableRoutes = require("./routes/tableRoutes");
const reservationRoutes = require("./routes/reservationRoutes");


app.use("/api/auth", authRoutes);

app.use("/api/tables", tableRoutes);

app.use("/api/reservations", reservationRoutes);


app.get("/", (req,res)=>{
    res.send("Restaurant Reservation Backend is Running!");
});


const PORT = process.env.PORT || 5000;


app.listen(PORT, ()=>{
    console.log(`🚀 Server running on port ${PORT}`);
});