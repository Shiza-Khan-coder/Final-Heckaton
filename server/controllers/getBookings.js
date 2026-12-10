const Booking = require("../models/Booking");

const getBookings = async (req, res) => {
  try {
    const role = String(req.user.role).toLowerCase();

    let filter = {};

    if (role === "customer") {
      filter = {
        customer: req.user.id,
      };
    }

    if (role === "provider") {
      filter = {
        provider: req.user.id,
      };
    }

    const bookings = await Booking.find(filter)
      .populate("customer", "name email")
      .populate("provider", "name email")
      .sort({ createdAt: -1 });

    res.json({
      bookings,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getBookings,
};