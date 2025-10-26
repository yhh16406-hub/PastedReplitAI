import { db } from "./db";
import { projects } from "@shared/schema";
import { readFileSync } from "fs";
import { join } from "path";

async function addProject() {
  console.log("📝 Adding new project: تصميم بوستات او فيديوهات...");

  try {
    // Read the cover image and convert to base64
    const coverPath = join(process.cwd(), "attached_assets", "WhatsApp Image 2025-10-09 at 10.33.51 AM_1761500629076.jpeg");
    const coverBuffer = readFileSync(coverPath);
    const coverBase64 = `data:image/jpeg;base64,${coverBuffer.toString('base64')}`;

    // Read the first video
    const video1Path = join(process.cwd(), "attached_assets", "WhatsApp Video 2025-10-09 at 10.33.51 AM_1761500664939.mp4");
    const video1Buffer = readFileSync(video1Path);
    const video1Base64 = `data:video/mp4;base64,${video1Buffer.toString('base64')}`;

    // Read the second video
    const video2Path = join(process.cwd(), "attached_assets", "WhatsApp Video 2025-10-09 at 10.33.51 AM (1)_1761500715833.mp4");
    const video2Buffer = readFileSync(video2Path);
    const video2Base64 = `data:video/mp4;base64,${video2Buffer.toString('base64')}`;

    // Insert the project
    const [newProject] = await db.insert(projects).values({
      uniqueId: "p2",
      title: "تصميم بوستات او فيديوهات",
      student: "مريم سالم سويد الشعيلي",
      grade: "12/4",
      contact: "",
      description: "تصميم بوستات وفيديوهات احترافية للمناسبات والأعمال",
      cover: coverBase64,
      images: [],
      videos: [video1Base64, video2Base64],
    }).returning();

    console.log(`✅ Project added successfully: "${newProject.title}"`);
    console.log(`   Student: ${newProject.student}`);
    console.log(`   Grade: ${newProject.grade}`);
    console.log(`   Videos: ${newProject.videos?.length || 0} videos added`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding project:", error);
    process.exit(1);
  }
}

addProject();
