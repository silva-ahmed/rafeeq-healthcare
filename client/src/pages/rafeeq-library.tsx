import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, BookOpen, Video, FileText, ChevronRight, Download, Filter } from "lucide-react";

const resources = [
    {
        id: 1,
        title: "أساسيات العلاج الطبيعي المنزلي",
        type: "video",
        duration: "15 دقيقة",
        category: "علاج طبيعي",
        thumbnail: "https://img.freepik.com/free-photo/physiotherapist-doing-healing-treatment-on-child-s-leg_23-2149028886.jpg"
    },
    {
        id: 2,
        title: "دليل التغذية السليمة للأطفال",
        type: "pdf",
        pages: "24 صفحة",
        category: "تغذية",
        thumbnail: "https://img.freepik.com/free-photo/fresh-healthy-food-top-view_23-2148107386.jpg"
    },
    {
        id: 3,
        title: "تمارين تقوية عضلات الظهر",
        type: "video",
        duration: "10 دقائق",
        category: "تمارين",
        thumbnail: "https://img.freepik.com/free-photo/physiotherapist-working-with-patient-clinic_23-2149028867.jpg"
    },
    {
        id: 4,
        title: "كيفية التعامل مع التشنجات",
        type: "article",
        readTime: "5 دقائق",
        category: "توعية",
        thumbnail: "https://img.freepik.com/free-vector/doctor-examining-patient-clinic_23-2148857876.jpg"
    }
];

export default function RafeeqLibrary() {
  return (
    <RafeeqLayout>
      <div className="space-y-8 animate-in fade-in duration-700 pb-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">المكتبة والمصادر 📚</h1>
                <p className="text-gray-500 font-medium">محتوى تعليمي وتثقيفي موثوق لمساعدتك في رحلة العلاج</p>
            </div>
            <div className="flex gap-2">
                <Button variant="outline" className="rounded-xl border-gray-200 gap-2 font-bold">
                    <Filter className="w-4 h-4" />
                    تصفية
                </Button>
                <div className="bg-white border border-gray-200 rounded-xl p-1 flex">
                    <Button variant="ghost" size="sm" className="rounded-lg bg-[#119698]/10 text-[#119698] font-bold">الكل</Button>
                    <Button variant="ghost" size="sm" className="rounded-lg text-gray-500 font-bold hover:bg-gray-50">فيديو</Button>
                    <Button variant="ghost" size="sm" className="rounded-lg text-gray-500 font-bold hover:bg-gray-50">مقالات</Button>
                </div>
            </div>
        </div>

        {/* Featured Section */}
        <div className="relative rounded-[32px] overflow-hidden bg-[#119698] text-white shadow-xl h-[300px] flex items-center">
             <div className="absolute inset-0 bg-[url('https://img.freepik.com/free-photo/mother-helping-her-son-with-cp-do-exercises_23-2149363842.jpg')] bg-cover bg-center opacity-40 mix-blend-overlay"></div>
             <div className="absolute inset-0 bg-gradient-to-r from-[#119698] via-[#119698]/80 to-transparent"></div>
             
             <div className="relative z-10 p-10 max-w-2xl space-y-6">
                 <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold border border-white/30">جديد المكتبة</span>
                 <h2 className="text-4xl font-black leading-tight">سلسلة التأهيل الحركي المكثف</h2>
                 <p className="text-lg font-medium text-white/90">كورس متكامل من 10 حلقات يشرح أهم التمارين المنزلية بشكل مبسط وعملي.</p>
                 <Button className="bg-white text-[#119698] hover:bg-gray-100 h-12 px-8 rounded-xl font-bold shadow-lg">
                     <Play className="w-5 h-5 ml-2 fill-current" />
                     ابدأ المشاهدة الآن
                 </Button>
             </div>
        </div>

        {/* Categories Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {resources.map((item) => (
                <Card key={item.id} className="rounded-[24px] border-none shadow-md hover:shadow-xl transition-all duration-300 bg-white overflow-hidden group cursor-pointer">
                    <div className="h-48 relative overflow-hidden">
                        <img src={item.thumbnail} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                        <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-sm">
                            {item.category}
                        </div>
                        <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                             <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40">
                                 {item.type === 'video' ? <Play className="w-5 h-5 text-white fill-current" /> : <BookOpen className="w-5 h-5 text-white" />}
                             </div>
                        </div>
                    </div>
                    <CardContent className="p-5">
                        <div className="flex items-center gap-2 text-xs font-bold text-gray-400 mb-2">
                            {item.type === 'video' && <Video className="w-3 h-3" />}
                            {item.type === 'pdf' && <Download className="w-3 h-3" />}
                            {item.type === 'article' && <FileText className="w-3 h-3" />}
                            <span>{item.duration || item.pages || item.readTime}</span>
                        </div>
                        <h3 className="font-bold text-lg text-gray-900 leading-snug mb-4 line-clamp-2">{item.title}</h3>
                        <div className="flex items-center text-[#119698] font-bold text-sm group-hover:translate-x-[-5px] transition-transform">
                            عرض المحتوى
                            <ChevronRight className="w-4 h-4 mr-1" />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>

      </div>
    </RafeeqLayout>
  );
}