const Table = require("../models/Table");


// Add New Table (Admin)
const addTable = async (req, res) => {

    try {

        const { tableNumber, capacity } = req.body;


        const existingTable = await Table.findOne({
            tableNumber
        });


        if(existingTable){

            return res.status(400).json({
                message:"Table already exists"
            });

        }


        const table = new Table({

            tableNumber,
            capacity

        });


        await table.save();


        res.status(201).json({

            message:"Table Added Successfully",
            table

        });


    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// Get All Tables
const getTables = async(req,res)=>{

    try{

        const tables = await Table.find();


        res.status(200).json(tables);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



// Get Available Tables
const getAvailableTables = async(req,res)=>{

    try{


        const tables = await Table.find({
            available:true
        });


        res.status(200).json(tables);


    }catch(error){

        res.status(500).json({
            message:error.message
        });

    }

};



module.exports = {

    addTable,
    getTables,
    getAvailableTables

};