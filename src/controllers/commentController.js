const commentService = require("../services/commentService");

exports.createComment = async (req, res) => {
  const postId = parseInt(req.params.postId, 10);
  const { content } = req.body;
  await commentService.createComment(req.user.id, postId, content);
  res.redirect("back");
};
