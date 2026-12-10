const Booking = require("../models/Booking");
const Notification = require("../models/Notification");
const Provider = require("../models/Provider");
const User = require("../models/User");
const Transaction = require("../models/Transaction");

const createBooking = async (req, res) => {
  try {
    const { service, area, price, idempotencyKey } = req.body;

    if (!idempotencyKey) {
      return res.status(400).json({
        message: "Idempotency key is required",
      });
    }

    const existingBooking = await Booking.findOne({ idempotencyKey });

    if (existingBooking) {
      const existingCustomer = await User.findById(req.user.id);

      return res.status(200).json({
        message: "Booking already processed",
        booking: existingBooking,
        walletBalance: existingCustomer?.walletBalance || 0,
      });
    }

    const customer = await User.findById(req.user.id);

    if (!customer) {
      return res.status(404).json({
        message: "Customer not found",
      });
    }

    const bookingPrice = Number(price);

    if (!Number.isFinite(bookingPrice) || bookingPrice <= 0) {
      return res.status(400).json({
        message: "Invalid booking price",
      });
    }

    if (customer.walletBalance < bookingPrice) {
      return res.status(400).json({
        message: `Insufficient wallet balance. Your balance is PKR ${customer.walletBalance}`,
      });
    }

    const provider = await Provider.findOne({
      service: service,
      status: "Verified",
      verified: true,
    }).sort({ createdAt: 1 });

    if (!provider) {
      return res.status(400).json({
        message: `No verified provider is available for ${service}`,
      });
    }

    const count = await Booking.countDocuments();

    const trackingNumber = `SH-2026-${String(count + 1).padStart(4, "0")}`;

    customer.walletBalance -= bookingPrice;
    await customer.save();

    await Transaction.create({
      user: customer._id,
      type: "Debit",
      amount: bookingPrice,
      description: `${service} booking`,
    });

    const booking = await Booking.create({
      trackingNumber,
      idempotencyKey,
      customer: req.user.id,
      provider: provider.user,
      service,
      area,
      price: bookingPrice,
      status: "Requested",
      statusHistory: [
        {
          status: "Requested",
          changedAt: new Date(),
        },
      ],
    });

    const notification = await Notification.create({
      user: provider.user,
      booking: booking._id,
      message: `New ${service} booking request received`,
    });

    const io = req.app.get("io");

    if (io) {
      io.to(provider.user.toString()).emit("newBooking", {
        bookingId: booking._id,
        trackingNumber: booking.trackingNumber,
        service: booking.service,
        area: booking.area,
        price: booking.price,
        status: booking.status,
      });

      io.to(provider.user.toString()).emit("newNotification", {
        id: notification._id,
        message: notification.message,
        read: notification.read,
      });
    }

    res.status(201).json({
      message: "Booking created successfully",
      booking,
      walletBalance: customer.walletBalance,
    });
  } catch (error) {
    console.error("CREATE BOOKING ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const booking = await Booking.findById(req.params.id);

    if (!booking) {
      return res.status(404).json({
        message: "Booking not found",
      });
    }

    const role = String(req.user.role).toLowerCase();

    if (role !== "provider" && role !== "admin") {
      return res.status(403).json({
        message: "Only provider or admin can update booking status",
      });
    }

    if (
      role === "provider" &&
      (!booking.provider ||
        booking.provider.toString() !== req.user.id.toString())
    ) {
      return res.status(403).json({
        message: "You are not assigned to this booking",
      });
    }

    const allowedStatuses = [
      "Requested",
      "Accepted",
      "On the way",
      "In Progress",
      "Completed",
      "Cancelled",
    ];

    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({
        message: "Invalid booking status",
      });
    }

    booking.status = status;

    booking.statusHistory.push({
      status,
      changedAt: new Date(),
    });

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
      message: "Booking status updated successfully",
      booking,
      notification,
    });
  } catch (error) {
    console.error("UPDATE BOOKING ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  createBooking,
  updateBookingStatus,
};