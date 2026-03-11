
const Booking = require("../models/Booking");
const Trip = require("../models/Trip");

exports.bookTrip = async(req,res)=>{
 const {user,trip,seats} = req.body;
 const tripData = await Trip.findById(trip);

 if(tripData.availableSeats < seats){
  return res.status(400).json({message:"Not enough seats"});
 }

 tripData.availableSeats -= seats;
 await tripData.save();

 const booking = new Booking({user,trip,seats});
 await booking.save();

 res.json(booking);
};
