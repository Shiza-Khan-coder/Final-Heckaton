const express = require("express");
const { protect, authorize } = require("../middleware/authMiddleware");

const router = express.Router();

router.get("/admin", protect, authorize("Admin"), (req, res) => {
  res.json({ message: "Admin access granted" });
});

module.exports = router;