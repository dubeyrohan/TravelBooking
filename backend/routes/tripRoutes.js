
const express = require("express");
const router = express.Router();
const {getTrips,searchTrips,createTrip} = require("../controllers/tripController");

router.get("/",getTrips);
router.get("/search",searchTrips);
router.post("/admin/create",createTrip);

module.exports = router;
