import type { Project } from "@shared/schema";

const STORAGE_KEY = "teacher_projects_v1";

export function getStoredProjects(): Project[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) return [];
    return JSON.parse(stored) as Project[];
  } catch (error) {
    console.error("Error loading projects from localStorage:", error);
    return [];
  }
}

export function saveProject(project: Project): void {
  try {
    const projects = getStoredProjects();
    projects.unshift(project);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(projects));
  } catch (error) {
    console.error("Error saving project to localStorage:", error);
    throw error;
  }
}

export function deleteProject(id: string): void {
  try {
    const projects = getStoredProjects();
    const filtered = projects.filter((p) => p.id !== id);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(filtered));
  } catch (error) {
    console.error("Error deleting project from localStorage:", error);
    throw error;
  }
}

export function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}
