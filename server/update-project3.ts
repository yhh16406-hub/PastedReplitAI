import { db } from "./db";
import { projects } from "@shared/schema";
import { eq } from "drizzle-orm";
import { readFileSync } from "fs";
import { join } from "path";

async function updateProject() {
  console.log("📝 Updating project: بيع الماكولات و المشروبات...");

  try {
    // Get the current project
    const [currentProject] = await db
      .select()
      .from(projects)
      .where(eq(projects.uniqueId, "p3"));

    if (!currentProject) {
      console.error("❌ Project not found!");
      process.exit(1);
    }

    // Read the new image
    const newImagePath = join(process.cwd(), "attached_assets", "WhatsApp Image 2025-10-09 at 10.34.45 AM_1761502693328.jpeg");
    const newImageBuffer = readFileSync(newImagePath);
    const newImageBase64 = `data:image/jpeg;base64,${newImageBuffer.toString('base64')}`;

    // Read the new video
    const newVideoPath = join(process.cwd(), "attached_assets", "WhatsApp Video 2025-10-09 at 10.34.45 AM_1761502700722.mp4");
    const newVideoBuffer = readFileSync(newVideoPath);
    const newVideoBase64 = `data:video/mp4;base64,${newVideoBuffer.toString('base64')}`;

    // Update the project with additional media
    const updatedImages = [...(currentProject.images || []), newImageBase64];
    const updatedVideos = [...(currentProject.videos || []), newVideoBase64];

    await db
      .update(projects)
      .set({
        images: updatedImages,
        videos: updatedVideos,
      })
      .where(eq(projects.uniqueId, "p3"));

    console.log(`✅ Project updated successfully!`);
    console.log(`   Total Images: ${updatedImages.length}`);
    console.log(`   Total Videos: ${updatedVideos.length}`);
    
    process.exit(0);
  } catch (error) {
    console.error("❌ Error updating project:", error);
    process.exit(1);
  }
}

updateProject();
