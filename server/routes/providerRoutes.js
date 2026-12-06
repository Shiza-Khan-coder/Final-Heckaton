const express = require("express");
const multer = require("multer");

const {
  applyProvider,
  verifyProvider,
  rejectProvider,
} = require("../controllers/providerController");

const Provider = require("../models/Provider");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

const upload = multer({ dest: "uploads/" });

router.get(
  "/",
  protect,
  authorize("Admin"),
  async (req, res) => {
    try {
      const providers = await Provider.find()
        .populate("user", "name email phone area")
        .sort({ createdAt: -1 });

      res.json({ providers });
    } catch (error) {
      res.status(500).json({ message: error.message });
    }
  }
);

router.post(
  "/apply",
  protect,
  authorize("Provider"),
  upload.single("documents"),
  applyProvider
);

router.patch(
  "/:id/verify",
  protect,
  authorize("Admin"),
  verifyProvider
);

router.patch(
  "/:id/reject",
  protect,
  authorize("Admin"),
  rejectProvider
);

module.exports = router;