require("dotenv").config();
const { PrismaClient } = require("@prisma/client");
const { faker } = require("@faker-js/faker");
const bcrypt = require("bcrypt");

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding...");

  await prisma.like.deleteMany();
  await prisma.comment.deleteMany();
  await prisma.follow.deleteMany();
  await prisma.post.deleteMany();
  await prisma.profile.deleteMany();
  await prisma.user.deleteMany();

  const passwordHash = await bcrypt.hash("password", 10);

  const users = [];
  for (let i = 0; i < 10; i++) {
    const username = faker.internet.username().toLowerCase();
    const user = await prisma.user.create({
      data: {
        email: faker.internet.email(),
        username,
        passwordHash,
        profile: {
          create: {
            displayName: faker.person.fullName(),
            bio: faker.lorem.sentence(),
            avatarUrl: faker.image.avatar()
          }
        }
      },
      include: { profile: true }
    });
    users.push(user);
  }

  for (const user of users) {
    const others = users.filter((u) => u.id !== user.id);
    const sample = faker.helpers.arrayElements(others, 3);
    for (const target of sample) {
      await prisma.follow.create({
        data: {
          followerId: user.id,
          followingId: target.id,
          status: "ACCEPTED"
        }
      });
    }
  }

  for (const user of users) {
    for (let i = 0; i < 3; i++) {
      const post = await prisma.post.create({
        data: {
          authorId: user.id,
          content: faker.lorem.paragraph()
        }
      });

      const commenters = faker.helpers.arrayElements(users, 3);
      for (const commenter of commenters) {
        await prisma.comment.create({
          data: {
            authorId: commenter.id,
            postId: post.id,
            content: faker.lorem.sentence()
          }
        });
      }

      const likers = faker.helpers.arrayElements(users, 4);
      for (const liker of likers) {
        await prisma.like.create({
          data: {
            userId: liker.id,
            postId: post.id
          }
        });
      }
    }
  }

  console.log("Seed complete");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
