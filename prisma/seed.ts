import { PrismaClient } from "@prisma/client";
import { PrismaLibSql } from "@prisma/adapter-libsql";
import { hash } from "bcryptjs";

const adapter = new PrismaLibSql({
  url: process.env.DATABASE_URL || "file:./dev.db",
});

const prisma = new PrismaClient({ adapter });

async function main() {
  const passwordHash = await hash("User123!", 12);
  const adminHash = await hash("Admin123!", 12);

  await prisma.user.upsert({
    where: { email: "user@lifeos.ai" },
    update: {},
    create: {
      email: "user@lifeos.ai",
      name: "Demo User",
      passwordHash,
      role: "USER",
      preferences: {
        create: {
          timezone: "UTC",
          language: "en",
          onboardingComplete: true,
        },
      },
    },
  });

  await prisma.user.upsert({
    where: { email: "admin@lifeos.ai" },
    update: {},
    create: {
      email: "admin@lifeos.ai",
      name: "Admin",
      passwordHash: adminHash,
      role: "ADMIN",
      preferences: {
        create: {
          timezone: "UTC",
          language: "en",
          onboardingComplete: true,
        },
      },
    },
  });

  console.log("Demo accounts seeded successfully");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
