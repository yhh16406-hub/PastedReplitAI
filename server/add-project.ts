import { db } from "./db";
import { projects } from "@shared/schema";
import { readFileSync } from "fs";
import { join } from "path";

async function addProject() {
  console.log("📝 Adding new project...");

  try {
    // Read the cover image and convert to base64
    const imagePath = join(process.cwd(), "attached_assets", "WhatsApp Image 2025-10-09 at 10.30.50 AM (1)_1761498738797.jpeg");
    const imageBuffer = readFileSync(imagePath);
    const base64Image = `data:image/jpeg;base64,${imageBuffer.toString('base64')}`;

    // Insert the project
    const [newProject] = await db.insert(projects).values({
      uniqueId: "p1",
      title: "صناعة الكوكيز",
      student: "سلمى بنت سليم الشكيلي",
      grade: "12/4",
      contact: "92165831",
      description: "كوكيز منزلي بنكهة مميزة وتغليف جذاب، مناسب للهدايا والمناسبات.",
      cover: base64Image,
      images: [],
      videos: [],
    }).returning();

    console.log(`✅ Project added successfully: "${newProject.title}"`);
    console.log(`   Student: ${newProject.student}`);
    console.log(`   Grade: ${newProject.grade}`);
    console.log(`   Contact: ${newProject.contact}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding project:", error);
    process.exit(1);
  }
}

addProject();
