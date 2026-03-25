const prisma = require("../config/db");

exports.getAllUsersWithFollowStatus = async (currentUserId) => {
  const users = await prisma.user.findMany({
    include: {
      profile: true,
      followers: {
        where: { followerId: currentUserId }
      },
      following: {
        where: { followingId: currentUserId }
      }
    }
  });

  return users.map((u) => {
    let followStatus = "NONE";
    const rel = u.followers[0];
    if (rel) followStatus = rel.status;
    return { ...u, followStatus };
  });
};

exports.getUserProfile = async (userId, currentUserId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    include: {
      profile: true,
      posts: {
        orderBy: { createdAt: "desc" },
        include: {
          comments: {
            include: { author: { include: { profile: true } } }
          },
          likes: true
        }
      }
    }
  });
  if (!user) return null;

  const isSelf = userId === currentUserId;

  return { user, isSelf };
};
