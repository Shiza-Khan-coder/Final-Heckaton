const express = require("express");

const bookingController = require("../controllers/bookingController");
const { getBookings } = require("../controllers/getBookings");

const {
  protect,
  authorize,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post(
  "/",
  protect,
  authorize("Customer"),
  bookingController.createBooking
);

router.get(
  "/",
  protect,
  getBookings
);

router.patch(
  "/:id/status",
  protect,
  authorize("Provider", "Admin"),
  bookingController.updateBookingStatus
);

module.exports = router;