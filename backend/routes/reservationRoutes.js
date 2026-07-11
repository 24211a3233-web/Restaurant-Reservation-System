const express = require("express");
const router = express.Router();

const {
    createReservation,
    getMyReservations,
    cancelReservation,
    getAllReservations,
    updateReservation
} = require("../controllers/reservationController");

const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");
// Create Reservation
router.post(
    "/",
    authMiddleware,
    createReservation
);

// View My Reservations
router.get(
    "/my",
    authMiddleware,
    getMyReservations
);

// Cancel Reservation
router.delete(
    "/:id",
    authMiddleware,
    cancelReservation
);
// Admin - View All Reservations
router.get(
    "/",
    authMiddleware,
    roleMiddleware("admin"),
    getAllReservations
);

// Admin - Update Reservation
router.put(
    "/:id",
    authMiddleware,
    roleMiddleware("admin"),
    updateReservation
);
module.exports = router;