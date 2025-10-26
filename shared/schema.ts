import { pgTable, text, serial } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Database schema for projects table
export const projects = pgTable("projects", {
  id: serial("id").primaryKey(),
  uniqueId: text("unique_id").notNull().unique(),
  title: text("title").notNull(),
  student: text("student").notNull(),
  grade: text("grade").default(""),
  contact: text("contact").default(""),
  description: text("description").default(""),
  cover: text("cover").notNull(),
  images: text("images").array().default([]),
  videos: text("videos").array().default([]),
});

// Insert schema from Drizzle
export const insertProjectDbSchema = createInsertSchema(projects).omit({
  id: true,
});

// Public-facing project schema (without internal database id)
export const projectSchema = z.object({
  id: z.string(),
  title: z.string(),
  student: z.string(),
  grade: z.string().optional(),
  contact: z.string().optional(),
  description: z.string().optional(),
  cover: z.string(),
  images: z.array(z.string()).default([]),
  videos: z.array(z.string()).default([]),
});

export const insertProjectSchema = projectSchema.omit({ id: true });

export type Project = z.infer<typeof projectSchema>;
export type InsertProject = z.infer<typeof insertProjectSchema>;

// Base projects to seed the database
export const baseProjects: Project[] = [
  {
    id: "p1",
    title: "صناعة الكوكيز",
    student: "سلمى بنت سليم الشكيلية",
    grade: "12/4",
    contact: "99219765",
    description: "كوكيز منزلي بنكهة مميزة وتغليف جذاب، مناسب للهدايا والمناسبات.",
    cover: "https://drive.google.com/uc?export=view&id=1avGUAiD2rkPhqF290BOab1Jhm3o-mrCj",
    images: [],
    videos: [],
  },
  {
    id: "p2",
    title: "صابونية التفتيح",
    student: "الوافي الحديدي",
    grade: "حادي عشر ثاني",
    contact: "79334700",
    description: "مشروع صابونية التفتيح - منتج طبيعي للعناية بالبشرة.",
    cover: "@assets/WhatsApp Image 2025-10-09 at 10.37.24 AM_1761505058353.jpeg",
    images: ["@assets/WhatsApp Image 2025-10-09 at 10.37.23 AM (1)_1761505066078.jpeg"],
    videos: ["@assets/WhatsApp Video 2025-10-09 at 10.37.23 AM_1761505058354.mp4"],
  },
];
