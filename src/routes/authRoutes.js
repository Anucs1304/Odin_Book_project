const express = require("express");
const passport = require("passport");
const authController = require("../controllers/authController");

const router = express.Router();

router.get("/login", authController.getLogin);
router.post(
  "/login",
  passport.authenticate("local", {
    successRedirect: "/posts/feed",
    failureRedirect: "/auth/login"
  })
);

router.get("/signup", authController.getSignup);
router.post("/signup", authController.postSignup);

router.post("/logout", authController.postLogout);

module.exports = router;
