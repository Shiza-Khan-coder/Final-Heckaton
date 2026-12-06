const express = require("express");

const {
  createBooking,
  updateBookingStatus,
} = require("../controllers/bookingController");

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
  createBooking
);

router.get(
  "/",
  protect,
  getBookings
);

router.patch(
  "/:id/status",
  protect,
  authorize("Customer", "Provider", "Admin"),
  updateBookingStatus
);

module.exports = router;