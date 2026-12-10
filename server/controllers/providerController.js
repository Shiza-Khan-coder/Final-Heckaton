// const Provider = require("../models/Provider");

// const applyProvider = async (req, res) => {
//   try {
//     const { service, category, areasServed, experience } = req.body;

//     const existing = await Provider.findOne({ user: req.user.id });

//     if (existing) {
//       return res.status(400).json({
//         message: "Provider application already exists",
//       });
//     }

//     const provider = await Provider.create({
//       user: req.user.id,
//       service: service || "General Services",
//       category: category || "Home Services",
//       areasServed: Array.isArray(areasServed)
//         ? areasServed
//         : areasServed
//           ? [areasServed]
//           : [],
//       experience: Number(experience) || 0,
//       document: req.file ? req.file.path : null,
//     });

//     res.status(201).json({
//       message: "Provider application submitted",
//       provider,
//     });
//   } catch (error) {
//     console.error("PROVIDER APPLY ERROR:", error);
//     res.status(500).json({
//       message: error.message,
//     });
//   }
// };

// const verifyProvider = async (req, res) => {
//   try {
//     const provider = await Provider.findById(req.params.id);

//     if (!provider) {
//       return res.status(404).json({ message: "Provider not found" });
//     }

//     provider.verified = true;
//     provider.status = "Verified";

//     await provider.save();

//     res.json({
//       message: "Provider verified successfully",
//       provider,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// const rejectProvider = async (req, res) => {
//   try {
//     const provider = await Provider.findById(req.params.id);

//     if (!provider) {
//       return res.status(404).json({ message: "Provider not found" });
//     }

//     provider.verified = false;
//     provider.status = "Rejected";

//     await provider.save();

//     res.json({
//       message: "Provider rejected",
//       provider,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// module.exports = {
//   applyProvider,
//   verifyProvider,
//   rejectProvider,
// };


const Provider = require("../models/Provider");
const User = require("../models/User");
const Notification = require("../models/Notification");

const sendNotification = async (req, userId, message) => {
  const notification = await Notification.create({
    user: userId,
    message,
  });

  const io = req.app.get("io");

  if (io) {
    io.to(userId.toString()).emit("newNotification", {
      id: notification._id,
      message: notification.message,
      read: notification.read,
      createdAt: notification.createdAt,
    });
  }

  return notification;
};

const applyProvider = async (req, res) => {
  try {
    const { service, category, areasServed, experience } = req.body;

    const existing = await Provider.findOne({
      user: req.user.id,
    });

    if (existing) {
      return res.status(400).json({
        message: "Provider application already exists",
      });
    }

    const provider = await Provider.create({
      user: req.user.id,
      service: service || "General Services",
      category: category || "Home Services",
      areasServed: Array.isArray(areasServed)
        ? areasServed
        : areasServed
          ? [areasServed]
          : [],
      experience: Number(experience) || 0,
      document: req.file ? req.file.path : null,
      status: "Pending",
      verified: false,
    });

    const admins = await User.find({
      role: "Admin",
    }).select("_id");

    const providerName = req.user.name || "A provider";

    for (const admin of admins) {
      await sendNotification(
        req,
        admin._id,
        `${providerName} has submitted a provider application for ${provider.service}.`
      );
    }

    res.status(201).json({
      message: "Provider application submitted",
      provider,
    });
  } catch (error) {
    console.error("PROVIDER APPLY ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const verifyProvider = async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id).populate(
      "user",
      "name email phone area"
    );

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    provider.verified = true;
    provider.status = "Verified";

    await provider.save();

    const notification = await sendNotification(
      req,
      provider.user._id,
      `Your provider application has been approved. You are now a verified provider for ${provider.service}.`
    );

    res.json({
      message: "Provider verified successfully",
      provider,
      notification,
    });
  } catch (error) {
    console.error("VERIFY PROVIDER ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

const rejectProvider = async (req, res) => {
  try {
    const provider = await Provider.findById(req.params.id).populate(
      "user",
      "name email phone area"
    );

    if (!provider) {
      return res.status(404).json({
        message: "Provider not found",
      });
    }

    provider.verified = false;
    provider.status = "Rejected";

    await provider.save();

    const notification = await sendNotification(
      req,
      provider.user._id,
      `Your provider application has been rejected for ${provider.service}.`
    );

    res.json({
      message: "Provider rejected",
      provider,
      notification,
    });
  } catch (error) {
    console.error("REJECT PROVIDER ERROR:", error);

    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  applyProvider,
  verifyProvider,
  rejectProvider,
};