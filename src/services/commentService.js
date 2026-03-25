const prisma = require("../config/db");

exports.createComment = async (userId, postId, content) => {
  if (!content || !content.trim()) return;
  await prisma.comment.create({
    data: {
      authorId: userId,
      postId,
      content
    }
  });
};
