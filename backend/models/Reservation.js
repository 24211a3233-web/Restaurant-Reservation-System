const mongoose = require("mongoose");

const reservationSchema = new mongoose.Schema({

    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    table: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Table",
        required: true
    },

    reservationDate: {
        type: String,
        required: true
    },

    reservationTime: {
        type: String,
        required: true
    },

    guests: {
        type: Number,
        required: true
    },

    status: {
        type: String,
        enum: ["Booked", "Cancelled"],
        default: "Booked"
    }

});

module.exports = mongoose.model("Reservation", reservationSchema);