const jwt = require("jsonwebtoken");
const User = require("../models/User");

const authMiddleware = async (req, res, next) => {

    try {

        // Get token from header
        const token = req.headers.authorization?.split(" ")[1];


        if (!token) {
            return res.status(401).json({
                message: "No token provided"
            });
        }


        // Verify token
        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );


        // Find user
        const user = await User.findById(decoded.id)
        .select("-password");


        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }


        // Store user details in request
        req.user = user;


        next();


    } catch(error){

        res.status(401).json({
            message:"Invalid Token"
        });

    }

};


module.exports = authMiddleware;