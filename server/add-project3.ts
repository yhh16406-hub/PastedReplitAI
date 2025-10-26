import { db } from "./db";
import { projects } from "@shared/schema";
import { readFileSync } from "fs";
import { join } from "path";

async function addProject() {
  console.log("📝 Adding new project: بيع الماكولات و المشروبات...");

  try {
    // Read the cover image (first image)
    const coverPath = join(process.cwd(), "attached_assets", "WhatsApp Image 2025-10-09 at 10.34.44 AM (1)_1761502314659.jpeg");
    const coverBuffer = readFileSync(coverPath);
    const coverBase64 = `data:image/jpeg;base64,${coverBuffer.toString('base64')}`;

    // Read the second image for the gallery
    const image2Path = join(process.cwd(), "attached_assets", "WhatsApp Image 2025-10-09 at 10.34.44 AM_1761502321419.jpeg");
    const image2Buffer = readFileSync(image2Path);
    const image2Base64 = `data:image/jpeg;base64,${image2Buffer.toString('base64')}`;

    // Insert the project
    const [newProject] = await db.insert(projects).values({
      uniqueId: "p3",
      title: "بيع الماكولات و المشروبات",
      student: "الزهراء بنت سالم بن راشد الشكيليه",
      grade: "8/2",
      contact: "92231077",
      description: "بيع الماكولات والمشروبات الطازجة والمميزة",
      cover: coverBase64,
      images: [image2Base64],
      videos: [],
    }).returning();

    console.log(`✅ Project added successfully: "${newProject.title}"`);
    console.log(`   Student: ${newProject.student}`);
    console.log(`   Grade: ${newProject.grade}`);
    console.log(`   Contact: ${newProject.contact}`);
    console.log(`   Images: ${newProject.images?.length || 0} additional images`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error adding project:", error);
    process.exit(1);
  }
}

addProject();
