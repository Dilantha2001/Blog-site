const express = require("express");
const {
  registerController,
  loginController,
  googleAuthController,
} = require("../control/userController");
const router = express.Router();

//Create User
router.post("/register", registerController);

router.post("/login", loginController);
router.post("/google-auth", googleAuthController);
module.exports = router;
