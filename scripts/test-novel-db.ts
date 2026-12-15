import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

// Load .env.local before importing prisma so POOLED_DATABASE_URL is available
const envLocal = path.resolve(process.cwd(), ".env.local");
if (fs.existsSync(envLocal)) {
  dotenv.config({ path: envLocal });
}

async function main() {
  // Dynamic import ensures dotenv runs before db.ts checks process.env
  const { prisma } = await import("../lib/db");

  console.log("Creating starter project and manuscript...");
  const created = await prisma.project.create({
    data: {
      title: "Test Novel: The Neon Clock",
      manuscript: {
        create: {
          childrenIds: [],
        },
      },
    },
    include: {
      manuscript: true,
    },
  });
  console.log("Created:", JSON.stringify(created, null, 2));

  console.log("\nQuerying all projects...");
  const projects = await prisma.project.findMany({
    orderBy: { updatedAt: "desc" },
    include: {
      manuscript: {
        include: {
          parts: true,
          chapters: true,
          scenes: true,
        },
      },
    },
  });
  console.log("Found:", JSON.stringify(projects, null, 2));

  await prisma.$disconnect();
}

main().catch((err) => {
  console.error("Test failed:", err);
  process.exit(1);
});
