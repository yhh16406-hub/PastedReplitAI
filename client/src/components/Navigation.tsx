import { Link, useLocation } from "wouter";
import { Sparkles, Home, FolderOpen, MessageCircle, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [location] = useLocation();

  const navItems = [
    { path: "/", label: "الرئيسية", icon: Home },
    { path: "/projects", label: "المشاريع", icon: FolderOpen },
    { path: "/contact", label: "تواصلي معنا", icon: MessageCircle },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 border-b border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-primary" data-testid="logo-icon" />
            <Link href="/" data-testid="link-home-logo">
              <span className="text-xl font-bold text-foreground">معرض المشاريع</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              return (
                <Link key={item.path} href={item.path} data-testid={`link-nav-${item.path.slice(1) || 'home'}`}>
                  <Button
                    variant={isActive ? "secondary" : "ghost"}
                    className="gap-2"
                    data-testid={`button-nav-${item.path.slice(1) || 'home'}`}
                  >
                    <Icon className="w-4 h-4" />
                    {item.label}
                  </Button>
                </Link>
              );
            })}
          </div>

          <Link href="/teacher" data-testid="link-teacher">
            <Button variant="ghost" size="icon" data-testid="button-teacher-access">
              <GraduationCap className="w-5 h-5" />
            </Button>
          </Link>
        </div>

        <div className="md:hidden pb-3 flex gap-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.path;
            return (
              <Link key={item.path} href={item.path} data-testid={`link-mobile-${item.path.slice(1) || 'home'}`}>
                <Button
                  variant={isActive ? "secondary" : "ghost"}
                  size="sm"
                  className="gap-2"
                  data-testid={`button-mobile-${item.path.slice(1) || 'home'}`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </Button>
              </Link>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
