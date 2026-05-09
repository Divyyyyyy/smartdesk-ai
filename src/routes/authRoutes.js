const express = require("express");
const { register, login, refresh, logout } = require("../controllers/authController");
const {
  registerValidator,
  loginValidator,
  refreshValidator,
} = require("../utils/validators");

const router = express.Router();

router.post("/register", registerValidator, register);
router.post("/login", loginValidator, login);
router.post("/refresh", refreshValidator, refresh);
router.post("/logout", logout);

module.exports = router;
