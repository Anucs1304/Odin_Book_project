const followService = require("../services/followService");

exports.requestFollow = async (req, res) => {
  const targetId = parseInt(req.params.id, 10);
  await followService.requestFollow(req.user.id, targetId);
  res.redirect("back");
};

exports.acceptFollow = async (req, res) => {
  const followerId = parseInt(req.params.id, 10);
  await followService.acceptFollow(req.user.id, followerId);
  res.redirect("back");
};
