import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Project, InsertProject } from "@shared/schema";
import { apiRequest } from "@/lib/queryClient";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/hooks/use-toast";
import { Lock, Plus, Trash2, Image as ImageIcon, Video, Eye } from "lucide-react";
function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

const loginSchema = z.object({
  password: z.string().min(1, "الرجاء إدخال كلمة المرور"),
});

const projectFormSchema = z.object({
  title: z.string().min(1, "عنوان المشروع مطلوب"),
  student: z.string().min(1, "اسم الطالبة مطلوب"),
  grade: z.string().optional(),
  contact: z.string().optional(),
  description: z.string().optional(),
  coverFile: z.instanceof(FileList).optional(),
  imagesFiles: z.instanceof(FileList).optional(),
  videosFiles: z.instanceof(FileList).optional(),
});

export default function Teacher() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [teacherPassword, setTeacherPassword] = useState("");
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const loginForm = useForm<z.infer<typeof loginSchema>>({
    resolver: zodResolver(loginSchema),
    defaultValues: { password: "" },
  });

  const projectForm = useForm<z.infer<typeof projectFormSchema>>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: {
      title: "",
      student: "",
      grade: "",
      contact: "",
      description: "",
    },
  });

  const { data: projects } = useQuery<Project[]>({
    queryKey: ["/api/projects"],
    enabled: isAuthenticated,
  });

  const teacherProjects = projects?.filter((p) => p.id.startsWith("u")) || [];

  const validatePasswordMutation = useMutation({
    mutationFn: async (password: string) => {
      const response = await apiRequest("POST", "/api/teacher/validate", { password });
      const result = await response.json();
      return result;
    },
  });

  const addProjectMutation = useMutation({
    mutationFn: async (data: InsertProject & { password: string }) => {
      return await apiRequest("POST", "/api/projects", data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "تم إضافة المشروع بنجاح",
        description: "تم حفظ المشروع في النظام",
      });
      projectForm.reset();
    },
    onError: (error: any) => {
      toast({
        title: "خطأ",
        description: error.message || "حدث خطأ أثناء إضافة المشروع",
        variant: "destructive",
      });
    },
  });

  const deleteProjectMutation = useMutation({
    mutationFn: async (id: string) => {
      return await apiRequest("DELETE", `/api/projects/${id}`, { password: teacherPassword });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["/api/projects"] });
      toast({
        title: "تم حذف المشروع",
        description: "تم حذف المشروع من النظام",
      });
    },
    onError: (error: any) => {
      toast({
        title: "خطأ",
        description: error.message || "حدث خطأ أثناء حذف المشروع",
        variant: "destructive",
      });
    },
  });

  const handleLogin = async (values: z.infer<typeof loginSchema>) => {
    const result = await validatePasswordMutation.mutateAsync(values.password);
    
    if (result.valid) {
      setIsAuthenticated(true);
      setTeacherPassword(values.password);
      toast({
        title: "مرحباً بك",
        description: "تم تسجيل الدخول بنجاح",
      });
    } else {
      toast({
        title: "خطأ في كلمة المرور",
        description: "كلمة المرور غير صحيحة",
        variant: "destructive",
      });
    }
  };

  const handleAddProject = async (values: z.infer<typeof projectFormSchema>) => {
    try {
      let cover = "";
      const images: string[] = [];
      const videos: string[] = [];

      if (values.coverFile && values.coverFile.length > 0) {
        cover = await fileToBase64(values.coverFile[0]);
      } else {
        toast({
          title: "خطأ",
          description: "الرجاء اختيار صورة الغلاف",
          variant: "destructive",
        });
        return;
      }

      if (values.imagesFiles) {
        for (let i = 0; i < Math.min(values.imagesFiles.length, 5); i++) {
          const base64 = await fileToBase64(values.imagesFiles[i]);
          images.push(base64);
        }
      }

      if (values.videosFiles) {
        for (let i = 0; i < Math.min(values.videosFiles.length, 2); i++) {
          const base64 = await fileToBase64(values.videosFiles[i]);
          videos.push(base64);
        }
      }

      const projectData = {
        title: values.title,
        student: values.student,
        grade: values.grade || "",
        contact: values.contact || "",
        description: values.description || "",
        cover,
        images,
        videos,
        password: teacherPassword,
      };

      await addProjectMutation.mutateAsync(projectData);
    } catch (error) {
      console.error("Error processing files:", error);
      toast({
        title: "خطأ",
        description: "حدث خطأ أثناء معالجة الملفات",
        variant: "destructive",
      });
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background py-12 px-4">
        <Card className="w-full max-w-md p-8" data-testid="card-login">
          <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
              <Lock className="w-8 h-8 text-primary" />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-2" data-testid="heading-login">
              دخول المعلمة
            </h1>
            <p className="text-muted-foreground">
              الرجاء إدخال كلمة المرور للوصول إلى لوحة التحكم
            </p>
          </div>

          <Form {...loginForm}>
            <form onSubmit={loginForm.handleSubmit(handleLogin)} className="space-y-4">
              <FormField
                control={loginForm.control}
                name="password"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>كلمة المرور</FormLabel>
                    <FormControl>
                      <Input
                        type="password"
                        placeholder="أدخل كلمة المرور"
                        {...field}
                        data-testid="input-password"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button
                type="submit"
                className="w-full"
                disabled={validatePasswordMutation.isPending}
                data-testid="button-login"
              >
                {validatePasswordMutation.isPending ? "جاري التحقق..." : "دخول"}
              </Button>
            </form>
          </Form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8" data-testid="section-header">
          <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
            لوحة تحكم المعلمة
          </h1>
          <p className="text-muted-foreground">
            إضافة وإدارة مشاريع الطالبات
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          <Card className="p-6" data-testid="card-add-project">
            <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
              <Plus className="w-6 h-6" />
              إضافة مشروع جديد
            </h2>

            <Form {...projectForm}>
              <form onSubmit={projectForm.handleSubmit(handleAddProject)} className="space-y-4">
                <FormField
                  control={projectForm.control}
                  name="title"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>عنوان المشروع *</FormLabel>
                      <FormControl>
                        <Input placeholder="مثال: صناعة الكوكيز" {...field} data-testid="input-title" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={projectForm.control}
                  name="student"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>اسم الطالبة *</FormLabel>
                      <FormControl>
                        <Input placeholder="اسم الطالبة الكامل" {...field} data-testid="input-student" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <div className="grid sm:grid-cols-2 gap-4">
                  <FormField
                    control={projectForm.control}
                    name="grade"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>الصف</FormLabel>
                        <FormControl>
                          <Input placeholder="12/4" {...field} data-testid="input-grade" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />

                  <FormField
                    control={projectForm.control}
                    name="contact"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>رقم التواصل</FormLabel>
                        <FormControl>
                          <Input placeholder="99219765" {...field} data-testid="input-contact" />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>

                <FormField
                  control={projectForm.control}
                  name="description"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>وصف المشروع</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="وصف تفصيلي عن المشروع..."
                          rows={4}
                          {...field}
                          data-testid="input-description"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={projectForm.control}
                  name="coverFile"
                  render={({ field: { value, onChange, ...field } }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" />
                        صورة الغلاف *
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="image/*"
                          onChange={(e) => onChange(e.target.files)}
                          {...field}
                          data-testid="input-cover"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={projectForm.control}
                  name="imagesFiles"
                  render={({ field: { value, onChange, ...field } }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <ImageIcon className="w-4 h-4" />
                        صور إضافية (حتى 5 صور)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="image/*"
                          multiple
                          onChange={(e) => onChange(e.target.files)}
                          {...field}
                          data-testid="input-images"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <FormField
                  control={projectForm.control}
                  name="videosFiles"
                  render={({ field: { value, onChange, ...field } }) => (
                    <FormItem>
                      <FormLabel className="flex items-center gap-2">
                        <Video className="w-4 h-4" />
                        فيديوهات (حتى 2 فيديو)
                      </FormLabel>
                      <FormControl>
                        <Input
                          type="file"
                          accept="video/*"
                          multiple
                          onChange={(e) => onChange(e.target.files)}
                          {...field}
                          data-testid="input-videos"
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />

                <Button
                  type="submit"
                  className="w-full gap-2"
                  disabled={addProjectMutation.isPending}
                  data-testid="button-submit"
                >
                  {addProjectMutation.isPending ? "جاري الإضافة..." : (
                    <>
                      <Plus className="w-4 h-4" />
                      إضافة المشروع
                    </>
                  )}
                </Button>
              </form>
            </Form>
          </Card>

          <div>
            <Card className="p-6" data-testid="card-project-list">
              <h2 className="text-2xl font-bold text-foreground mb-6 flex items-center gap-2">
                <Eye className="w-6 h-6" />
                المشاريع المضافة ({teacherProjects.length})
              </h2>

              {teacherProjects.length === 0 ? (
                <div className="text-center py-8 text-muted-foreground">
                  لم تقم بإضافة أي مشاريع بعد
                </div>
              ) : (
                <div className="space-y-3">
                  {teacherProjects.map((project) => (
                    <Card key={project.id} className="p-4 flex items-start gap-4" data-testid={`project-item-${project.id}`}>
                      <img
                        src={project.cover}
                        alt={project.title}
                        className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-foreground truncate" data-testid={`text-title-${project.id}`}>
                          {project.title}
                        </h3>
                        <p className="text-sm text-muted-foreground truncate">
                          {project.student}
                        </p>
                      </div>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => deleteProjectMutation.mutate(project.id)}
                        disabled={deleteProjectMutation.isPending}
                        data-testid={`button-delete-${project.id}`}
                      >
                        <Trash2 className="w-4 h-4 text-destructive" />
                      </Button>
                    </Card>
                  ))}
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
