const bcrypt = require("bcrypt");
const prisma = require("../config/db");

exports.getLogin = (req, res) => {
  res.render("auth/login");
};

exports.getSignup = (req, res) => {
  res.render("auth/signup");
};

exports.postSignup = async (req, res) => {
  const { email, username, password, displayName } = req.body;
  try {
    const hash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: {
        email,
        username,
        passwordHash: hash,
        profile: {
          create: {
            displayName: displayName || username,
            bio: "",
            avatarUrl: `https://api.dicebear.com/9.x/identicon/svg?seed=${username}`
          }
        }
      }
    });
    req.login(user, (err) => {
      if (err) throw err;
      res.redirect("/posts/feed");
    });
  } catch (err) {
    console.error(err);
    res.redirect("/auth/signup");
  }
};

exports.postLogout = (req, res, next) => {
  req.logout(function (err) {
    if (err) return next(err);
    res.redirect("/auth/login");
  });
};
