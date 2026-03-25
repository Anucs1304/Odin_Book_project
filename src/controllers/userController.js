const userService = require("../services/userService");

exports.getUsersIndex = async (req, res) => {
  const users = await userService.getAllUsersWithFollowStatus(req.user.id);
  res.render("users/users-index", { users });
};

exports.getUserProfile = async (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const profileData = await userService.getUserProfile(userId, req.user.id);
  if (!profileData) return res.status(404).send("User not found");
  res.render("users/profile", profileData);
};
