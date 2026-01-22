import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Search, MapPin, Star, Filter, Calendar, Stethoscope } from "lucide-react";
import RafeeqLayout from "@/components/rafeeq-layout";
import doctorMale from "@/assets/rafeeq-doctor-male.png";
import doctorFemale from "@/assets/rafeeq-doctor.png";

const specialists = [
  {
    id: 1,
    name: "د. سارة الأحمد",
    role: "علاج طبيعي أطفال",
    rating: 4.9,
    reviews: 124,
    location: "الرياض، حي النخيل",
    availability: "متاح اليوم",
    image: doctorFemale,
    tags: ["شلل دماغي", "تأخر حركي", "تأهيل"]
  },
  {
    id: 2,
    name: "د. محمد علي",
    role: "علاج وظيفي",
    rating: 4.8,
    reviews: 89,
    location: "جدة، حي السلامة",
    availability: "متاح غداً",
    image: doctorMale,
    tags: ["مهارات دقيقة", "استقلالية", "تكامل حسي"]
  },
  {
    id: 3,
    name: "د. ليلى خالد",
    role: "تخاطب ونطق",
    rating: 5.0,
    reviews: 56,
    location: "الدمام، حي الشاطئ",
    availability: "متاح اليوم",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=laila",
    tags: ["تأخر لغوي", "بلع", "تواصل"]
  },
  {
    id: 4,
    name: "د. عمر يوسف",
    role: "مخ وأعصاب أطفال",
    rating: 4.7,
    reviews: 210,
    location: "الرياض، العلياء",
    availability: "متاح الأحد",
    image: "https://api.dicebear.com/7.x/avataaars/svg?seed=omar",
    tags: ["تشخيص", "صرع", "متابعة دورية"]
  }
];

export default function RafeeqSpecialists() {
  return (
    <RafeeqLayout>
      <div className="space-y-10 animate-in fade-in duration-700">
        
        {/* Header Section */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">أخصائيين رفيق</h1>
                <p className="text-gray-500 font-medium text-lg">نخبة من أفضل المختصين المعتمدين لمتابعة حالة طفلك</p>
            </div>
            <Button variant="outline" className="gap-2 rounded-2xl h-12 px-6 border-2 border-gray-200 hover:border-[#119698] hover:text-[#119698] hover:bg-white font-bold transition-all">
                <Filter className="w-4 h-4" />
                تصفية النتائج
            </Button>
        </div>

        {/* Search */}
        <div className="bg-white p-3 rounded-[24px] shadow-xl shadow-gray-100 border border-gray-100 flex flex-col md:flex-row gap-3">
            <div className="flex-1 relative group">
                <Input placeholder="ابحث باسم الطبيب أو التخصص..." className="h-16 bg-gray-50 border-transparent rounded-2xl pr-14 text-lg font-medium focus:bg-white focus:border-[#119698] focus:ring-4 focus:ring-[#119698]/10 transition-all placeholder:text-gray-400" />
                <Search className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6 group-focus-within:text-[#119698] transition-colors" />
            </div>
            <div className="md:w-1/3 relative group">
                <Input placeholder="الموقع (المدينة)" className="h-16 bg-gray-50 border-transparent rounded-2xl pr-14 text-lg font-medium focus:bg-white focus:border-[#119698] focus:ring-4 focus:ring-[#119698]/10 transition-all placeholder:text-gray-400" />
                <MapPin className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-400 w-6 h-6 group-focus-within:text-[#119698] transition-colors" />
            </div>
            <Button className="h-16 px-10 rounded-2xl bg-[#119698] hover:bg-[#0d7a7c] text-white text-lg font-bold shadow-lg shadow-[#119698]/20 transition-transform active:scale-95">
                بحث
            </Button>
        </div>

        {/* Categories */}
        <div className="flex gap-3 overflow-x-auto pb-4 scrollbar-hide">
            {["الكل", "علاج طبيعي", "علاج وظيفي", "تخاطب", "مخ وأعصاب", "تغذية", "نفسي"].map((cat, i) => (
                <button key={i} className={`whitespace-nowrap px-8 py-3.5 rounded-2xl font-bold text-base transition-all duration-300 ${i === 0 ? "bg-[#119698] text-white shadow-lg shadow-[#119698]/30" : "bg-white border-2 border-gray-100 text-gray-600 hover:border-gray-200 hover:bg-gray-50"}`}>
                    {cat}
                </button>
            ))}
        </div>

        {/* Specialists Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">
            {specialists.map((doc) => (
                <Card key={doc.id} className="border border-gray-100 shadow-sm hover:shadow-2xl hover:border-[#119698]/20 transition-all duration-300 rounded-[32px] overflow-hidden group cursor-pointer bg-white">
                    <CardContent className="p-0">
                        <div className="p-8 pb-6 flex gap-6">
                            <div className="relative">
                                <div className="w-28 h-28 rounded-[24px] overflow-hidden shadow-lg border-4 border-white">
                                    <img src={doc.image} alt={doc.name} className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500" />
                                </div>
                                <div className="absolute -bottom-3 -right-3 bg-white p-1.5 rounded-full shadow-md">
                                    <div className="w-5 h-5 bg-green-500 rounded-full border-[3px] border-white animate-pulse"></div>
                                </div>
                            </div>
                            <div className="flex-1 space-y-2">
                                <div className="flex flex-col">
                                    <h3 className="font-extrabold text-xl text-gray-900 group-hover:text-[#119698] transition-colors line-clamp-1">{doc.name}</h3>
                                    <p className="text-[#119698] font-bold text-sm">{doc.role}</p>
                                </div>
                                <div className="flex items-center gap-2 text-xs font-bold text-gray-500">
                                    <MapPin className="w-4 h-4 text-gray-400" />
                                    {doc.location}
                                </div>
                                <div className="flex items-center gap-1.5 bg-yellow-50 px-3 py-1.5 rounded-lg w-fit">
                                    <Star className="w-4 h-4 text-yellow-500 fill-current" />
                                    <span className="text-sm font-black text-yellow-700">{doc.rating}</span>
                                    <span className="text-xs text-yellow-600/70 font-medium">({doc.reviews})</span>
                                </div>
                            </div>
                        </div>
                        
                        <div className="px-8 pb-6 flex flex-wrap gap-2">
                            {doc.tags.map(tag => (
                                <Badge key={tag} variant="secondary" className="bg-gray-50 text-gray-600 hover:bg-gray-100 font-bold px-3 py-1.5 rounded-lg border border-gray-100">
                                    {tag}
                                </Badge>
                            ))}
                        </div>

                        <div className="border-t border-gray-100 p-6 bg-gray-50/50 flex items-center justify-between">
                             <div className="flex items-center gap-2 text-sm text-green-700 font-bold bg-green-50 px-3 py-1.5 rounded-lg border border-green-100">
                                 <Calendar className="w-4 h-4" />
                                 {doc.availability}
                             </div>
                             <Button size="sm" className="bg-[#119698] hover:bg-[#0d7a7c] text-white px-6 h-10 rounded-xl shadow-lg shadow-[#119698]/20 font-bold transition-all">
                                 حجز موعد
                             </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>

      </div>
    </RafeeqLayout>
  );
}