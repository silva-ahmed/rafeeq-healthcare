import RafeeqSpecialistLayout from "@/components/rafeeq-specialist-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Search, Filter, MoreHorizontal, FileText, MessageSquare, Calendar } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const patients = [
    { id: 1, name: "أحمد إبراهيم", age: 5, condition: "شلل دماغي تشنجي", status: "تحسن ملحوظ", lastVisit: "20/01/2026", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=child1" },
    { id: 2, name: "سارة محمد", age: 7, condition: "تأخر حركي", status: "مستقر", lastVisit: "18/01/2026", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=child2" },
    { id: 3, name: "عمر فاروق", age: 4, condition: "صعوبات تعلم", status: "يحتاج متابعة", lastVisit: "15/01/2026", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=child3" },
    { id: 4, name: "ليلى خالد", age: 6, condition: "شلل نصفي", status: "تحسن طفيف", lastVisit: "22/01/2026", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=child4" },
    { id: 5, name: "يوسف علي", age: 8, condition: "توحد", status: "مستقر", lastVisit: "10/01/2026", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=child5" },
];

export default function RafeeqSpecialistPatients() {
  return (
    <RafeeqSpecialistLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">ملفات المرضى 📂</h1>
                <p className="text-gray-500 font-medium">إدارة ومتابعة ملفات {patients.length} مريض نشط</p>
            </div>
            <Button className="bg-[#2EC4B6] hover:bg-[#25a094] text-white rounded-xl shadow-lg font-bold">
                إضافة مريض جديد
            </Button>
        </div>

        {/* Search & Filter */}
        <div className="bg-white p-4 rounded-[24px] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
                <Input placeholder="ابحث باسم المريض أو رقم الملف..." className="h-12 bg-gray-50 border-transparent rounded-xl pr-12 text-lg focus:bg-white focus:border-[#2EC4B6] transition-all" />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
            <div className="flex gap-2">
                <Button variant="outline" className="h-12 rounded-xl border-gray-200 hover:border-[#2EC4B6] hover:text-[#2EC4B6] font-bold gap-2">
                    <Filter className="w-4 h-4" />
                    تصفية
                </Button>
            </div>
        </div>

        {/* Patients Grid */}
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {patients.map((patient) => (
                <Card key={patient.id} className="border border-gray-100 shadow-sm hover:shadow-md transition-all rounded-[24px] bg-white group cursor-pointer overflow-hidden">
                    <CardContent className="p-0">
                        <div className="p-6 flex items-start gap-4">
                            <div className="w-16 h-16 rounded-2xl overflow-hidden border-2 border-gray-100 shadow-sm">
                                <img src={patient.image} alt={patient.name} className="w-full h-full object-cover" />
                            </div>
                            <div className="flex-1">
                                <div className="flex justify-between items-start">
                                    <h3 className="font-bold text-lg text-gray-900 mb-1">{patient.name}</h3>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 -mt-1 -ml-2 text-gray-400 hover:text-gray-600">
                                        <MoreHorizontal className="w-5 h-5" />
                                    </Button>
                                </div>
                                <p className="text-sm font-medium text-gray-500 mb-2">{patient.age} سنوات • {patient.condition}</p>
                                <span className={`text-xs font-bold px-2.5 py-1 rounded-lg ${
                                    patient.status.includes("تحسن") ? "bg-green-100 text-green-700" : 
                                    patient.status.includes("مستقر") ? "bg-blue-100 text-blue-700" : 
                                    "bg-orange-100 text-orange-700"
                                }`}>
                                    {patient.status}
                                </span>
                            </div>
                        </div>
                        
                        <div className="bg-gray-50/50 border-t border-gray-100 p-4 grid grid-cols-3 gap-2">
                            <Button variant="ghost" className="flex flex-col h-auto py-2 gap-1 hover:bg-white hover:shadow-sm rounded-xl transition-all group/btn">
                                <FileText className="w-5 h-5 text-gray-400 group-hover/btn:text-[#2EC4B6]" />
                                <span className="text-[10px] font-bold text-gray-500">الملف</span>
                            </Button>
                            <Button variant="ghost" className="flex flex-col h-auto py-2 gap-1 hover:bg-white hover:shadow-sm rounded-xl transition-all group/btn">
                                <Calendar className="w-5 h-5 text-gray-400 group-hover/btn:text-[#2EC4B6]" />
                                <span className="text-[10px] font-bold text-gray-500">المواعيد</span>
                            </Button>
                            <Button variant="ghost" className="flex flex-col h-auto py-2 gap-1 hover:bg-white hover:shadow-sm rounded-xl transition-all group/btn">
                                <MessageSquare className="w-5 h-5 text-gray-400 group-hover/btn:text-[#2EC4B6]" />
                                <span className="text-[10px] font-bold text-gray-500">راسل</span>
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>

      </div>
    </RafeeqSpecialistLayout>
  );
}