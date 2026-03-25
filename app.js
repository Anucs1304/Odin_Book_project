const express = require("express");
const session = require("express-session");
const morgan = require("morgan");
const path = require("path");
const passport = require("passport");
const dotenv = require("dotenv");

dotenv.config();

const authRoutes = require("./src/routes/authRoutes");
const userRoutes = require("./src/routes/userRoutes");
const postRoutes = require("./src/routes/postRoutes");
const followRoutes = require("./src/routes/followRoutes");
const commentRoutes = require("./src/routes/commentRoutes");
const { ensureAuthenticated } = require("./src/middleware/auth");
require("./src/config/passport");

const app = express();
const PORT = process.env.PORT || 3000;

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));

app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(morgan("dev"));
app.use(express.static(path.join(__dirname, "public")));

app.use(
  session({
    secret: process.env.SESSION_SECRET || "secret",
    resave: false,
    saveUninitialized: false
  })
);

app.use(passport.initialize());
app.use(passport.session());

app.use((req, res, next) => {
  res.locals.currentUser = req.user;
  next();
});

app.get("/", ensureAuthenticated, (req, res) => {
  res.redirect("/posts/feed");
});

app.use("/auth", authRoutes);
app.use("/users", userRoutes);
app.use("/posts", postRoutes);
app.use("/follows", followRoutes);
app.use("/comments", commentRoutes);

app.get("/health", (req, res) => res.send("OK"));

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
