const express = require("express");
const {
  register,
  login,
  addMoney,
} = require("../controllers/authController");

const {
  protect,
} = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.post("/wallet/add", protect, addMoney);

module.exports = router;