const express = require("express");
const router = express.Router();


const {
    addTable,
    getTables,
    getAvailableTables

} = require("../controllers/tableController");


// Middleware
const authMiddleware = require("../middleware/authMiddleware");
const roleMiddleware = require("../middleware/roleMiddleware");



// Admin Add Table
router.post(
"/add",
authMiddleware,
roleMiddleware("admin"),
addTable
);


// Get All Tables
router.get(
"/",
authMiddleware,
getTables
);


// Get Available Tables
router.get(
"/available",
authMiddleware,
getAvailableTables
);



module.exports = router;