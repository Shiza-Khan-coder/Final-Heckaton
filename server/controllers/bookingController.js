const Booking = require("../models/Booking");
const Notification = require("../models/Notification");

const createBooking = async (req, res) => {
  try {
    const { service, area, price, provider } = req.body;

    const count = await Booking.countDocuments();
    const trackingNumber = `SH-2026-${String(count + 1).padStart(4, "0")}`;

    const booking = await Booking.create({
      trackingNumber,
      customer: req.user.id,
      provider: provider || null,
      service,
      area,
      price,
      status: "Requested",
      statusHistory: [
        {
          status: "Requested",
        },
      ],
    });

    res.status(201).json({
      message: "Booking created successfully",
      booking,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const { status } = req.body;

    booking.status = status;
    booking.statusHistory.push({ status });

    await booking.save();

    const notification = await Notification.create({
      user: booking.customer,
      booking: booking._id,
      message: `Booking ${booking.trackingNumber} is now ${status}`,
    });

    const io = req.app.get("io");

    if (io) {
      io.to(booking.customer.toString()).emit(
        "bookingStatusUpdated",
        {
          bookingId: booking._id,
          trackingNumber: booking.trackingNumber,
          status: booking.status,
        }
      );

      io.to(booking.customer.toString()).emit(
        "newNotification",
        {
          id: notification._id,
          message: notification.message,
          read: notification.read,
        }
      );

      if (booking.provider) {
        io.to(booking.provider.toString()).emit(
          "bookingStatusUpdated",
          {
            bookingId: booking._id,
            trackingNumber: booking.trackingNumber,
            status: booking.status,
          }
        );
      }
    }

    res.json({
      message: "Booking status updated",
      booking,
      notification,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createBooking,
  updateBookingStatus,
};