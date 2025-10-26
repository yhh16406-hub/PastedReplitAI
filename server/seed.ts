import { db } from "./db";
import { projects, baseProjects } from "@shared/schema";
import { eq } from "drizzle-orm";

async function seedDatabase() {
  console.log("🌱 Seeding database with base projects...");

  for (const project of baseProjects) {
    // Check if project already exists
    const [existing] = await db
      .select()
      .from(projects)
      .where(eq(projects.uniqueId, project.id));

    if (existing) {
      console.log(`✓ Project "${project.title}" already exists, skipping...`);
      continue;
    }

    // Insert the base project
    await db.insert(projects).values({
      uniqueId: project.id,
      title: project.title,
      student: project.student,
      grade: project.grade || "",
      contact: project.contact || "",
      description: project.description || "",
      cover: project.cover,
      images: project.images || [],
      videos: project.videos || [],
    });

    console.log(`✓ Added project: "${project.title}"`);
  }

  console.log("✅ Database seeding completed!");
  process.exit(0);
}

seedDatabase().catch((error) => {
  console.error("❌ Error seeding database:", error);
  process.exit(1);
});
