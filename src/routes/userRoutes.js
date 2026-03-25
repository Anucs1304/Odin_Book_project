const express = require("express");
const { ensureAuthenticated } = require("../middleware/auth");
const userController = require("../controllers/userController");

const router = express.Router();

router.get("/", ensureAuthenticated, userController.getUsersIndex);
router.get("/:id", ensureAuthenticated, userController.getUserProfile);

module.exports = router;
