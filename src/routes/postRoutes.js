const express = require("express");
const { ensureAuthenticated } = require("../middleware/auth");
const postController = require("../controllers/postController");

const router = express.Router();

router.get("/feed", ensureAuthenticated, postController.getFeed);
router.get("/new", ensureAuthenticated, postController.getNewPost);
router.post("/", ensureAuthenticated, postController.createPost);
router.post("/:id/like", ensureAuthenticated, postController.toggleLike);

module.exports = router;
