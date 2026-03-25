const postService = require("../services/postService");

exports.getFeed = async (req, res) => {
  const posts = await postService.getFeedForUser(req.user.id);
  res.render("posts/feed", { posts });
};

exports.getNewPost = (req, res) => {
  res.render("posts/new-post");
};

exports.createPost = async (req, res) => {
  const { content } = req.body;
  await postService.createPost(req.user.id, content);
  res.redirect("/posts/feed");
};

exports.toggleLike = async (req, res) => {
  const postId = parseInt(req.params.id, 10);
  await postService.toggleLike(req.user.id, postId);
  res.redirect("back");
};

exports.getPostById = async (req, res) => {
  const postId = parseInt(req.params.id, 10);
  const post = await postService.getPostById(postId);

  if (!post) return res.status(404).send("Post not found");

  res.render("posts/post", { post });
};
