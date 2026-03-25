const express = require("express");
const { ensureAuthenticated } = require("../middleware/auth");
const commentController = require("../controllers/commentController");

const router = express.Router();

router.post("/:postId", ensureAuthenticated, commentController.createComment);

module.exports = router;
