import { useQuery } from "@tanstack/react-query";
import { useParams, Link } from "wouter";
import type { Project } from "@shared/schema";
import { ImageGallery } from "@/components/ImageGallery";
import { VideoPlayer } from "@/components/VideoPlayer";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, User, GraduationCap, Phone, MessageCircle } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function ProjectDetail() {
  const { id } = useParams<{ id: string }>();
  
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const project = projects?.find((p) => p.id === id);

  if (isLoading) {
    return (
      <div className="min-h-screen py-12 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Skeleton className="h-10 w-32 mb-8" />
          <Skeleton className="aspect-video rounded-2xl mb-8" />
          <Skeleton className="h-12 w-3/4 mb-4" />
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-2/3" />
          </div>
        </div>
      </div>
    );
  }

  if (!project) {
    return (
      <div className="min-h-screen py-12 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-3xl font-bold text-foreground mb-4">المشروع غير موجود</h1>
          <p className="text-muted-foreground mb-8">لم نتمكن من العثور على المشروع المطلوب</p>
          <Link href="/projects">
            <Button className="gap-2">
              <ArrowRight className="w-4 h-4" />
              العودة للمشاريع
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link href="/projects" data-testid="link-back">
          <Button variant="ghost" className="gap-2 mb-8" data-testid="button-back">
            <ArrowRight className="w-4 h-4" />
            العودة للمشاريع
          </Button>
        </Link>

        <div className="relative aspect-video rounded-2xl overflow-hidden mb-8" data-testid="cover-container">
          <img
            src={project.cover}
            alt={project.title}
            className="w-full h-full object-cover"
            data-testid="img-project-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        </div>

        <div className="space-y-8">
          <div>
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="heading-title">
              {project.title}
            </h1>

            <div className="grid sm:grid-cols-2 gap-4 mb-6">
              <Card className="p-4 flex items-center gap-3" data-testid="card-student">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <div className="text-sm text-muted-foreground">اسم الطالبة</div>
                  <div className="font-semibold text-foreground" data-testid="text-student">{project.student}</div>
                </div>
              </Card>

              {project.grade && (
                <Card className="p-4 flex items-center gap-3" data-testid="card-grade">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <GraduationCap className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">الصف</div>
                    <div className="font-semibold text-foreground" data-testid="text-grade">{project.grade}</div>
                  </div>
                </Card>
              )}

              {project.contact && (
                <Card className="p-4 flex items-center gap-3 sm:col-span-2" data-testid="card-contact">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                    <Phone className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <div className="text-sm text-muted-foreground">التواصل</div>
                    <div className="font-semibold text-foreground" dir="ltr" data-testid="text-contact">{project.contact}</div>
                  </div>
                </Card>
              )}
            </div>

            {project.description && (
              <Card className="p-6" data-testid="card-description">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <MessageCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-foreground mb-2">عن المشروع</h3>
                    <p className="text-muted-foreground leading-relaxed" data-testid="text-description">
                      {project.description}
                    </p>
                  </div>
                </div>
              </Card>
            )}
          </div>

          {project.images && project.images.length > 0 && (
            <div data-testid="section-gallery">
              <h2 className="text-2xl font-bold text-foreground mb-6">معرض الصور</h2>
              <ImageGallery images={project.images} title={project.title} />
            </div>
          )}

          {project.videos && project.videos.length > 0 && (
            <div data-testid="section-videos">
              <h2 className="text-2xl font-bold text-foreground mb-6">الفيديوهات</h2>
              <VideoPlayer videos={project.videos} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
