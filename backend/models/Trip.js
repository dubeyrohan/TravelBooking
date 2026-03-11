
const mongoose = require("mongoose");

const tripSchema = new mongoose.Schema({
 title:String,
 location:String,
 description:String,
 price:Number,
 availableSeats:Number,
 image:String
},{timestamps:true});

module.exports = mongoose.model("Trip",tripSchema);
