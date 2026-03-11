
const express = require("express");
const router = express.Router();
const {bookTrip} = require("../controllers/bookingController");

router.post("/",bookTrip);

module.exports = router;
