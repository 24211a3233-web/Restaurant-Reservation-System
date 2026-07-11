const Reservation = require("../models/Reservation");
const Table = require("../models/Table");

// Create Reservation
const createReservation = async (req, res) => {
    try {

        const { tableId, reservationDate, reservationTime, guests } = req.body;

        const table = await Table.findById(tableId);

        if (!table) {
            return res.status(404).json({
                message: "Table not found"
            });
        }

        if (guests > table.capacity) {
            return res.status(400).json({
                message: "Number of guests exceeds table capacity"
            });
        }

        const existingReservation = await Reservation.findOne({
            table: tableId,
            reservationDate,
            reservationTime,
            status: "Booked"
        });

        if (existingReservation) {
            return res.status(400).json({
                message: "Table is already reserved for this date and time"
            });
        }

        const reservation = new Reservation({
            user: req.user._id,
            table: tableId,
            reservationDate,
            reservationTime,
            guests
        });

        await reservation.save();

        res.status(201).json({
            message: "Reservation Created Successfully",
            reservation
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }
};

// Get My Reservations
const getMyReservations = async (req, res) => {

    try {

        const reservations = await Reservation.find({
            user: req.user._id
        })
        .populate("user", "name email")
        .populate("table", "tableNumber capacity");

        res.status(200).json(reservations);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Cancel Reservation
const cancelReservation = async (req, res) => {

    try {

        const reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({
                message: "Reservation not found"
            });
        }

        if (reservation.user.toString() !== req.user._id.toString()) {
            return res.status(403).json({
                message: "You can cancel only your own reservation"
            });
        }

        reservation.status = "Cancelled";

        await reservation.save();

        res.status(200).json({
            message: "Reservation Cancelled Successfully"
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// View All Reservations (Admin)
const getAllReservations = async (req, res) => {

    try {

        const reservations = await Reservation.find()
            .populate("user", "name email")
            .populate("table", "tableNumber capacity");

        res.status(200).json(reservations);

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

// Update Reservation Status (Admin)
const updateReservation = async (req, res) => {

    try {

        const { status } = req.body;

        if (!["Booked", "Cancelled"].includes(status)) {
            return res.status(400).json({
                message: "Invalid reservation status"
            });
        }

        const reservation = await Reservation.findById(req.params.id);

        if (!reservation) {
            return res.status(404).json({
                message: "Reservation not found"
            });
        }

        reservation.status = status;

        await reservation.save();

        res.status(200).json({
            message: "Reservation Updated Successfully",
            reservation
        });

    } catch (error) {

        res.status(500).json({
            message: error.message
        });

    }

};

module.exports = {
    createReservation,
    getMyReservations,
    cancelReservation,
    getAllReservations,
    updateReservation
};