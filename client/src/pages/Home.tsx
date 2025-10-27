import { useQuery } from "@tanstack/react-query";
import { Link } from "wouter";
import type { Project } from "@shared/schema";
import { Button } from "@/components/ui/button";
import { ProjectCard } from "@/components/ProjectCard";
import { Sparkles, ArrowLeft, Heart, Target, Users } from "lucide-react";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: projects, isLoading } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
  });

  const featuredProjects = projects?.slice(0, 3) || [];

  return (
    <div className="min-h-screen">
      <section className="relative bg-gradient-to-br from-primary/5 via-accent/5 to-background py-20 md:py-32" data-testid="section-hero">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent" />
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-6">
            <h2 className="text-xl md:text-2xl font-semibold text-primary" data-testid="school-name">
              مدرسة بسياء للتعليم الاساسي
            </h2>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="inline-flex items-center gap-2 bg-primary/10 text-primary px-4 py-2 rounded-full text-sm font-medium" data-testid="badge-welcome">
                <Sparkles className="w-4 h-4" />
                <span>مرحباً بكِ في معرض المشاريع</span>
              </div>
              
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground leading-tight" data-testid="heading-hero">
                اكتشفي إبداعات
                <span className="text-primary"> طالباتنا </span>
                المميزة
              </h1>
              
              <p className="text-lg md:text-xl text-muted-foreground leading-relaxed" data-testid="text-hero-description">
                فرصة لعرض مشاريعكِ المميزة من تصميم وإنتاج وصناعة. شاركي إبداعكِ وكوني جزءاً من رائدات الأعمال!
              </p>
              
              <div className="flex flex-wrap gap-4">
                <Link href="/projects" data-testid="link-browse-projects">
                  <Button size="lg" className="gap-2" data-testid="button-browse-projects">
                    تصفح المشاريع
                    <ArrowLeft className="w-4 h-4" />
                  </Button>
                </Link>
                <Link href="/contact" data-testid="link-share-project">
                  <Button size="lg" variant="outline" className="gap-2" data-testid="button-share-project">
                    <Sparkles className="w-4 h-4" />
                    شاركي مشروعك
                  </Button>
                </Link>
              </div>
            </div>

            <div className="relative" data-testid="hero-visual">
              <div className="absolute inset-0 bg-primary/20 rounded-full blur-3xl" />
              <div className="relative bg-gradient-to-br from-primary/30 to-accent/30 rounded-3xl p-8 backdrop-blur-sm border border-primary/20">
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 text-center">
                    <Sparkles className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-3xl font-bold text-foreground">50+</div>
                    <div className="text-sm text-muted-foreground">مشروع مميز</div>
                  </div>
                  <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 text-center">
                    <Users className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-3xl font-bold text-foreground">100+</div>
                    <div className="text-sm text-muted-foreground">طالبة مبدعة</div>
                  </div>
                  <div className="bg-background/80 backdrop-blur-sm rounded-2xl p-6 text-center col-span-2">
                    <Heart className="w-8 h-8 text-primary mx-auto mb-2" />
                    <div className="text-xl font-semibold text-foreground">دعم الإبداع الطلابي</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-background" data-testid="section-about">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Target className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">هدفنا</h3>
              <p className="text-muted-foreground">
                تشجيع ودعم طالباتنا على تطوير مهاراتهن وعرض إبداعاتهن في مجالات مختلفة
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">رؤيتنا</h3>
              <p className="text-muted-foreground">
                بناء جيل من رائدات الأعمال الصغيرات اللاتي يمتلكن المهارات والثقة لتحقيق أحلامهن
              </p>
            </div>

            <div className="text-center space-y-4">
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                <Heart className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-xl font-semibold text-foreground">قيمنا</h3>
              <p className="text-muted-foreground">
                الإبداع، الجودة، والتميز في كل مشروع تقدمه طالباتنا المبدعات
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 bg-accent/5" data-testid="section-featured">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="heading-featured">
              المشاريع المميزة
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              اكتشفي بعض المشاريع الإبداعية التي قامت بها طالباتنا
            </p>
          </div>

          {isLoading ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="aspect-[4/3] rounded-xl" />
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </div>
              ))}
            </div>
          ) : featuredProjects.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">لا توجد مشاريع حالياً</p>
            </div>
          )}

          <div className="text-center mt-12">
            <Link href="/projects" data-testid="link-view-all">
              <Button size="lg" variant="outline" className="gap-2" data-testid="button-view-all">
                عرض جميع المشاريع
                <ArrowLeft className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <section className="py-20 bg-primary/5" data-testid="section-cta">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Sparkles className="w-16 h-16 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
            هل لديكِ مشروع مميز؟
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            شاركي إبداعك معنا وكوني جزءاً من رائدات الأعمال الصغيرات في مدرستنا
          </p>
          <Link href="/contact" data-testid="link-cta-contact">
            <Button size="lg" className="gap-2" data-testid="button-cta-contact">
              تواصلي معنا الآن
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
        </div>
      </section>

      <footer className="py-4 bg-background border-t">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs text-muted-foreground" data-testid="footer-credit">
            عمل الطالبة وسن ابراهيم الشكيليه
          </p>
        </div>
      </footer>
    </div>
  );
}
