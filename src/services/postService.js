const prisma = require("../config/db");

exports.getFeedForUser = async (userId) => {
  const follows = await prisma.follow.findMany({
    where: { followerId: userId, status: "ACCEPTED" },
    select: { followingId: true }
  });

  const ids = [userId, ...follows.map((f) => f.followingId)];

  const posts = await prisma.post.findMany({
    where: { authorId: { in: ids } },
    orderBy: { createdAt: "desc" },
    include: {
      author: { include: { profile: true } },
      comments: {
        include: { author: { include: { profile: true } } }
      },
      likes: true
    }
  });

  return posts;
};

exports.createPost = async (userId, content) => {
  if (!content || !content.trim()) return;
  await prisma.post.create({
    data: {
      authorId: userId,
      content
    }
  });
};

exports.toggleLike = async (userId, postId) => {
  const existing = await prisma.like.findUnique({
    where: {
      userId_postId: { userId, postId }
    }
  }).catch(() => null);

  if (existing) {
    await prisma.like.delete({ where: { id: existing.id } });
  } else {
    await prisma.like.create({
      data: { userId, postId }
    });
  }
};

exports.getPostById = async (postId) => {
  return prisma.post.findUnique({
    where: { id: postId },
    include: {
      author: { include: { profile: true } },
      comments: {
        orderBy: { createdAt: "asc" },
        include: { author: { include: { profile: true } } }
      },
      likes: true
    }
  });
};
