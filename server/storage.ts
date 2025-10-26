import type { Project, InsertProject } from "@shared/schema";
import { projects, baseProjects } from "@shared/schema";
import { db } from "./db";
import { eq } from "drizzle-orm";

export interface IStorage {
  getAllProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  deleteProject(id: string): Promise<boolean>;
}

export class DatabaseStorage implements IStorage {
  async getAllProjects(): Promise<Project[]> {
    const dbProjects = await db.select().from(projects);
    
    // Convert database projects to public format
    return dbProjects.map(p => ({
      id: p.uniqueId,
      title: p.title,
      student: p.student,
      grade: p.grade || "",
      contact: p.contact || "",
      description: p.description || "",
      cover: p.cover,
      images: p.images || [],
      videos: p.videos || [],
    }));
  }

  async getProject(id: string): Promise<Project | undefined> {
    const [project] = await db
      .select()
      .from(projects)
      .where(eq(projects.uniqueId, id));
    
    if (!project) return undefined;
    
    return {
      id: project.uniqueId,
      title: project.title,
      student: project.student,
      grade: project.grade || "",
      contact: project.contact || "",
      description: project.description || "",
      cover: project.cover,
      images: project.images || [],
      videos: project.videos || [],
    };
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const uniqueId = "u" + Date.now() + Math.random().toString(36).slice(2, 10);
    
    const [newProject] = await db
      .insert(projects)
      .values({
        uniqueId,
        title: insertProject.title,
        student: insertProject.student,
        grade: insertProject.grade || "",
        contact: insertProject.contact || "",
        description: insertProject.description || "",
        cover: insertProject.cover,
        images: insertProject.images || [],
        videos: insertProject.videos || [],
      })
      .returning();
    
    return {
      id: newProject.uniqueId,
      title: newProject.title,
      student: newProject.student,
      grade: newProject.grade || "",
      contact: newProject.contact || "",
      description: newProject.description || "",
      cover: newProject.cover,
      images: newProject.images || [],
      videos: newProject.videos || [],
    };
  }

  async deleteProject(id: string): Promise<boolean> {
    if (!id.startsWith("u")) {
      return false;
    }
    
    const result = await db
      .delete(projects)
      .where(eq(projects.uniqueId, id))
      .returning();
    
    return result.length > 0;
  }
}

export const storage = new DatabaseStorage();
