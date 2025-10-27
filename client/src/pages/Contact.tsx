import { Card } from "@/components/ui/card";
import { 
  Sparkles, 
  Palette, 
  Cookie, 
  Gem, 
  Heart,
  Camera,
  User,
  Mail,
  Phone
} from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen py-12 bg-background">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12" data-testid="section-header">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
            <Sparkles className="w-8 h-8 text-primary" />
          </div>
          <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4" data-testid="heading-contact">
            تواصلي معنا
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            شاركي مشروعك المميز معنا وكوني جزءاً من رائدات الأعمال
          </p>
        </div>

        <Card className="p-8 md:p-12 mb-8 bg-gradient-to-br from-primary/5 via-accent/5 to-background" data-testid="card-opportunity">
          <div className="text-center space-y-6">
            <div className="flex items-center justify-center gap-2">
              <Sparkles className="w-6 h-6 text-primary" />
              <h2 className="text-2xl md:text-3xl font-bold text-foreground">
                فرصة لعرض مشاريعكِ المميزة!
              </h2>
              <Sparkles className="w-6 h-6 text-primary" />
            </div>

            <div className="space-y-4 text-right" data-testid="content-examples">
              <p className="text-lg text-foreground font-semibold">
                📣 هل لديكِ مشروع صغير مبدع مثل:
              </p>

              <div className="grid sm:grid-cols-2 gap-4 text-right">
                <div className="flex items-center gap-3 bg-background/50 rounded-lg p-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Palette className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground">تصميم بوسترات وفيديوهات</span>
                </div>

                <div className="flex items-center gap-3 bg-background/50 rounded-lg p-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Cookie className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground">إنتاج كوكيز أو حلويات</span>
                </div>

                <div className="flex items-center gap-3 bg-background/50 rounded-lg p-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Gem className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground">صناعة أساور وإكسسوارات</span>
                </div>

                <div className="flex items-center gap-3 bg-background/50 rounded-lg p-4">
                  <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0">
                    <Heart className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-foreground">منتجات تجميلية أو غيرها</span>
                </div>
              </div>

              <div className="bg-primary/10 rounded-lg p-6 space-y-3">
                <p className="text-lg font-semibold text-foreground flex items-center gap-2">
                  📌 شاركي إبداعكِ معنا!
                </p>
                
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Camera className="w-5 h-5" />
                  <span>صور ونماذج من المنتج/الخدمة: (ترسل الصور على الخاص)</span>
                </div>

                <p className="text-sm text-muted-foreground">
                  📍 ملاحظة: سيتم عرض الإعلان في موقع المشاريع الطلابية ليتعرف الجميع على أعمالكِ الرائعة!
                </p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-8 md:p-12" data-testid="card-teacher-contact">
          <div className="text-center space-y-6">
            <div className="w-20 h-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
              <User className="w-10 h-10 text-primary" />
            </div>

            <div>
              <h3 className="text-2xl font-bold text-foreground mb-2">
                📩 التواصل مع أخصائية التوجيه المهني
              </h3>
              <p className="text-xl font-semibold text-primary" data-testid="text-teacher-name">
                الأستاذة شيخة الوردي
              </p>
            </div>

            <div className="flex flex-col items-center gap-4 pt-4">
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5" />
                <span>يمكنك إرسال صور مشروعك والتفاصيل عبر البريد الإلكتروني</span>
              </div>
              <div className="flex items-center gap-3 text-foreground">
                <Phone className="w-5 h-5 text-primary" />
                <span className="font-semibold text-lg" data-testid="text-teacher-phone">99219765</span>
              </div>
            </div>

            <div className="bg-accent/20 rounded-lg p-6 mt-6">
              <p className="text-lg font-semibold text-foreground flex items-center justify-center gap-2">
                <Sparkles className="w-5 h-5 text-primary" />
                لا تفوتي الفرصة وكوني جزءاً من رائدات الأعمال الصغيرات في مدرستنا!
                <Sparkles className="w-5 h-5 text-primary" />
              </p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
