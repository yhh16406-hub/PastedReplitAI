import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertProjectSchema } from "@shared/schema";
import { z } from "zod";

const TEACHER_PASSWORD = "oman2025w";

function validateTeacherPassword(password: string): boolean {
  return password === TEACHER_PASSWORD;
}

export async function registerRoutes(app: Express): Promise<Server> {
  app.get("/api/projects", async (_req, res) => {
    try {
      const projects = await storage.getAllProjects();
      res.json(projects);
    } catch (error) {
      console.error("Error fetching projects:", error);
      res.status(500).json({ error: "Failed to fetch projects" });
    }
  });

  app.get("/api/projects/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const project = await storage.getProject(id);
      
      if (!project) {
        res.status(404).json({ error: "Project not found" });
        return;
      }
      
      res.json(project);
    } catch (error) {
      console.error("Error fetching project:", error);
      res.status(500).json({ error: "Failed to fetch project" });
    }
  });

  app.post("/api/teacher/validate", async (req, res) => {
    try {
      const { password } = req.body;
      
      if (!password || typeof password !== "string") {
        res.status(400).json({ error: "Password is required" });
        return;
      }
      
      const isValid = validateTeacherPassword(password);
      res.json({ valid: isValid });
    } catch (error) {
      console.error("Error validating password:", error);
      res.status(500).json({ error: "Failed to validate password" });
    }
  });

  app.post("/api/projects", async (req, res) => {
    try {
      const { password, ...projectData } = req.body;
      
      if (!validateTeacherPassword(password)) {
        res.status(401).json({ error: "كلمة المرور غير صحيحة" });
        return;
      }
      
      const validatedData = insertProjectSchema.parse(projectData);
      const project = await storage.createProject(validatedData);
      res.status(201).json(project);
    } catch (error) {
      if (error instanceof z.ZodError) {
        res.status(400).json({ error: "Validation error", details: error.errors });
        return;
      }
      console.error("Error creating project:", error);
      res.status(500).json({ error: "Failed to create project" });
    }
  });

  app.delete("/api/projects/:id", async (req, res) => {
    try {
      const { id } = req.params;
      const { password } = req.body;
      
      if (!validateTeacherPassword(password)) {
        res.status(401).json({ error: "كلمة المرور غير صحيحة" });
        return;
      }
      
      if (!id.startsWith("u")) {
        res.status(403).json({ error: "Cannot delete base projects" });
        return;
      }
      
      const deleted = await storage.deleteProject(id);
      
      if (!deleted) {
        res.status(404).json({ error: "Project not found" });
        return;
      }
      
      res.json({ success: true });
    } catch (error) {
      console.error("Error deleting project:", error);
      res.status(500).json({ error: "Failed to delete project" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
