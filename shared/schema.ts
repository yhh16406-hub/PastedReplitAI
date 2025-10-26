import { z } from "zod";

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
];
