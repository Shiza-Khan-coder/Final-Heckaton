// const Notification = require("../models/Notification");

// const getNotifications = async (req, res) => {
//   try {
//     const notifications = await Notification.find({
//       user: req.user.id,
//     }).sort({ createdAt: -1 });

//     const unreadCount = await Notification.countDocuments({
//       user: req.user.id,
//       read: false,
//     });

//     res.json({
//       unreadCount,
//       notifications,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// const markAsRead = async (req, res) => {
//   try {
//     const notification = await Notification.findOneAndUpdate(
//       {
//         _id: req.params.id,
//         user: req.user.id,
//       },
//       {
//         read: true,
//       },
//       { new: true }
//     );

//     if (!notification) {
//       return res.status(404).json({
//         message: "Notification not found",
//       });
//     }

//     res.json({
//       message: "Notification marked as read",
//       notification,
//     });
//   } catch (error) {
//     res.status(500).json({ message: error.message });
//   }
// };

// module.exports = {
//   getNotifications,
//   markAsRead,
// };


const Notification = require("../models/Notification");

const getNotifications = async (req, res) => {
  try {
    const notifications = await Notification.find({
      user: req.user.id,
    }).sort({ createdAt: -1 });

    const unreadCount = await Notification.countDocuments({
      user: req.user.id,
      read: false,
    });

    res.json({
      unreadCount,
      notifications,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

const markAsRead = async (req, res) => {
  try {
    const notification = await Notification.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      {
        read: true,
      },
      {
        new: true,
      }
    );

    if (!notification) {
      return res.status(404).json({
        message: "Notification not found",
      });
    }

    res.json({
      message: "Notification marked as read",
      notification,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

module.exports = {
  getNotifications,
  markAsRead,
};