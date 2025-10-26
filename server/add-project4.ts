import { db } from "./db";
import { projects } from "@shared/schema";
import { readFileSync } from "fs";
import { join } from "path";

async function addProject() {
  console.log("📝 Adding new project: مخاوير الفاتنه...");

  try {
    // Read the cover image (first image)
    const coverPath = join(process.cwd(), "attached_assets", "WhatsApp Image 2025-10-09 at 10.36.27 AM (2)_1761503553206.jpeg");
    const coverBuffer = readFileSync(coverPath);
    const coverBase64 = `data:image/jpeg;base64,${coverBuffer.toString('base64')}`;

    // Read additional images for gallery
    const image2Path = join(process.cwd(), "attached_assets", "WhatsApp Image 2025-10-09 at 10.36.27 AM (1)_1761503571800.jpeg");
    const image2Buffer = readFileSync(image2Path);
    const image2Base64 = `data:image/jpeg;base64,${image2Buffer.toString('base64')}`;

    const image3Path = join(process.cwd(), "attached_assets", "WhatsApp Image 2025-10-09 at 10.36.27 AM_1761503571801.jpeg");
    const image3Buffer = readFileSync(image3Path);
    const image3Base64 = `data:image/jpeg;base64,${image3Buffer.toString('base64')}`;

    // Read the video
    const videoPath = join(process.cwd(), "attached_assets", "WhatsApp Video 2025-10-09 at 10.36.27 AM_1761503593371.mp4");
    const videoBuffer = readFileSync(videoPath);
    const videoBase64 = `data:video/mp4;base64,${videoBuffer.toString('base64')}`;

    // Insert the project
    const [newProject] = await db.insert(projects).values({
      uniqueId: "p4",
      title: "مخاوير الفاتنه",
      student: "ريان سالم الشعيلي",
      grade: "12/5",
      contact: "78422133",
      description: "مخاوير فاخرة بتصاميم مميزة وجودة عالية",
      cover: coverBase64,
      images: [image2Base64, image3Base64],
      videos: [videoBase64],
    }).returning();

    console.log(`✅ Project added successfully: "${newProject.title}"`);
    console.log(`   Student: ${newProject.student}`);
    console.log(`   Grade: ${newProject.grade}`);
    console.log(`   Contact: ${newProject.contact}`);
    console.log(`   Images: ${newProject.images?.length || 0} additional images`);
    console.log(`   Videos: ${newProject.videos?.length || 0} videos`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding project:", error);
    process.exit(1);
  }
}

addProject();
