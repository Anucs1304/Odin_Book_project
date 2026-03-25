const express = require("express");
const { ensureAuthenticated } = require("../middleware/auth");
const followController = require("../controllers/followController");

const router = express.Router();

router.post("/:id/request", ensureAuthenticated, followController.requestFollow);
router.post("/:id/accept", ensureAuthenticated, followController.acceptFollow);

module.exports = router;
