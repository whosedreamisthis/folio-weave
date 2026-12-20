import fs from "node:fs";
import path from "node:path";
import dotenv from "dotenv";

for (const file of [".env.local", ".env"]) {
  const envPath = path.resolve(process.cwd(), file);
  if (fs.existsSync(envPath)) {
    dotenv.config({ path: envPath });
  }
}

async function main() {
  const { prisma } = await import("../lib/db");

  try {
    const project = await prisma.project.findFirst();
    if (!project) {
      throw new Error(
        "No project found in the database. Create a project first.",
      );
    }

    const characters = [
      {
        projectId: project.id,
        name: "Elena Vance",
        gender: "female" as const,
        age: 32,
        location: "Port Mercer",
        group: "main" as const,
        role: "Protagonist",
        occupation: "Maritime Archivist",
        goal: "Uncover the truth behind her sister's disappearance.",
        appearance:
          "Sharp eyes, shoulder-length dark hair, wears a faded wool coat.",
        personality: "Observant, stubborn, slow to trust, fiercely loyal.",
        habits:
          "Taps a silver fountain pen when thinking; double-checks locks.",
        background:
          "Raised by her grandfather near the docks before leaving for university.",
        internalConflicts:
          "Blames herself for not answering her sister's last letter.",
        externalConflicts:
          "The harbor commission is actively burying the archival records.",
      },
      {
        projectId: project.id,
        name: "Marcus Thorne",
        gender: "male" as const,
        age: 45,
        location: "Port Mercer",
        group: "support" as const,
        role: "Reluctant Ally",
        occupation: "Retired Tugboat Captain",
        goal: "Protect his remaining crew and keep his past buried.",
        appearance: "Weathered face, broad shoulders, graying beard.",
        personality: "Pragmatic, dry humor, guarded.",
        habits: "Drinks black coffee out of a chipped enamel mug.",
        background:
          "Worked the same shipping route the night the vessel vanished.",
        internalConflicts:
          "Torn between staying safe and finally telling the truth.",
        externalConflicts:
          "Owes a significant debt to the port's wealthiest contractor.",
      },
      {
        projectId: project.id,
        name: "Samira Haddad",
        gender: "nonBinary" as const,
        age: 27,
        location: "North District",
        group: "support" as const,
        role: "Investigator / Informant",
        occupation: "Local Journalist",
        goal: "Break the story before the municipal election.",
        appearance:
          "Short curly hair, wire-rimmed glasses, ink-stained fingers.",
        personality: "Energetic, blunt, curious to a fault.",
        habits:
          "Records voice memos while walking; forgets to eat on deadline.",
        background:
          "Moved to Port Mercer three years ago chasing a zoning scandal.",
        internalConflicts:
          "Wants to be taken seriously without burning sources.",
        externalConflicts:
          "Their editor is pressuring them to drop the investigation.",
      },
    ];

    for (const character of characters) {
      const existing = await prisma.character.findFirst({
        where: {
          projectId: character.projectId,
          name: character.name,
        },
        select: { id: true },
      });

      if (!existing) {
        await prisma.character.create({
          data: character,
        });
      }
    }

    console.log(
      `Seeded ${characters.length} characters for project "${project.title}" (${project.id}).`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
