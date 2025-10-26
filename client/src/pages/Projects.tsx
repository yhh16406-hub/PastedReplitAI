import { useQuery } from "@tanstack/react-query";
import type { Project } from "@shared/schema";
import { ProjectCard } from "@/components/ProjectCard";
import { Skeleton } from "@/components/ui/skeleton";
import { FolderOpen } from "lucide-react";

export default function Projects() {
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-testid="section-header">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <FolderOpen className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="heading-projects">
            جميع المشاريع
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto" data-testid="text-projects-description">
            تصفحي مجموعة المشاريع الإبداعية والمميزة التي قامت بها طالباتنا
          </p>
        </div>

        {isLoading ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="loading-grid">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div key={i} className="space-y-4">
                <Skeleton className="aspect-[4/3] rounded-xl" />
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </div>
            ))}
          </div>
        ) : projects && projects.length > 0 ? (
          <>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6" data-testid="projects-grid">
              {projects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
            <div className="text-center mt-12">
              <p className="text-muted-foreground" data-testid="text-total-count">
                عدد المشاريع: {projects.length}
              </p>
            </div>
          </>
        ) : (
          <div className="text-center py-20" data-testid="empty-state">
            <FolderOpen className="w-16 h-16 text-muted-foreground/50 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-foreground mb-2">لا توجد مشاريع حالياً</h3>
            <p className="text-muted-foreground">
              سيتم عرض المشاريع هنا عندما تقوم المعلمة بإضافتها
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
