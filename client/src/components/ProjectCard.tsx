import { Link } from "wouter";
import type { Project } from "@shared/schema";
import { Card } from "@/components/ui/card";
import { User, GraduationCap } from "lucide-react";

interface ProjectCardProps {
  project: Project;
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Link href={`/project/${project.id}`} data-testid={`link-project-${project.id}`}>
      <Card className="group overflow-hidden hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer h-full" data-testid={`card-project-${project.id}`}>
        <div className="relative aspect-[4/3] overflow-hidden">
          <img
            src={project.cover}
            alt={project.title}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
            data-testid={`img-project-cover-${project.id}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          <div className="absolute bottom-0 right-0 left-0 p-4">
            <h3 className="text-white text-xl font-semibold leading-tight" data-testid={`text-project-title-${project.id}`}>
              {project.title}
            </h3>
          </div>
        </div>
        
        <div className="p-4 space-y-2">
          <div className="flex items-center gap-2 text-muted-foreground text-sm">
            <User className="w-4 h-4" />
            <span data-testid={`text-student-name-${project.id}`}>{project.student}</span>
          </div>
          {project.grade && (
            <div className="flex items-center gap-2 text-muted-foreground text-sm">
              <GraduationCap className="w-4 h-4" />
              <span data-testid={`text-grade-${project.id}`}>{project.grade}</span>
            </div>
          )}
        </div>
      </Card>
    </Link>
  );
}
