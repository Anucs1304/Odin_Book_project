const prisma = require("../config/db");

exports.requestFollow = async (followerId, followingId) => {
  if (followerId === followingId) return;
  try {
    await prisma.follow.create({
      data: {
        followerId,
        followingId,
        status: "PENDING"
      }
    });
  } catch (e) {
  }
};

exports.acceptFollow = async (currentUserId, followerId) => {
  await prisma.follow.updateMany({
    where: {
      followerId,
      followingId: currentUserId,
      status: "PENDING"
    },
    data: { status: "ACCEPTED" }
  });
};
