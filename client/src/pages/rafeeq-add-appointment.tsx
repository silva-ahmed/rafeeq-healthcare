import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Calendar as CalendarIcon, Clock, MapPin, Video, Stethoscope, ChevronRight } from "lucide-react";
import { Link } from "wouter";

export default function RafeeqAddAppointment() {
  return (
    <RafeeqLayout>
      <div className="max-w-3xl mx-auto space-y-8 animate-in fade-in duration-700 pb-10">
        
        <div className="flex items-center gap-2 mb-4">
            <Link href="/schedule">
                <Button variant="ghost" size="icon" className="rounded-full">
                    <ChevronRight className="w-6 h-6" />
                </Button>
            </Link>
            <h1 className="text-3xl font-extrabold text-gray-900">حجز موعد جديد 📅</h1>
        </div>

        <Card className="rounded-[24px] border border-gray-100 shadow-lg bg-white overflow-hidden">
            <CardContent className="p-8 space-y-8">
                
                {/* Appointment Type */}
                <div className="space-y-4">
                    <Label className="text-lg font-bold text-gray-800">نوع الموعد</Label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                        <button className="flex flex-col items-center gap-3 p-4 rounded-2xl border-2 border-[#119698] bg-[#119698]/5 text-[#119698] transition-all">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm">
                                <MapPin className="w-6 h-6" />
                            </div>
                            <span className="font-bold">زيارة عيادة</span>
                        </button>
                        <button className="flex flex-col items-center gap-3 p-4 rounded-2xl border-2 border-gray-100 hover:border-[#119698]/50 hover:bg-gray-50 text-gray-600 transition-all">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                                <Video className="w-6 h-6" />
                            </div>
                            <span className="font-bold">استشارة أونلاين</span>
                        </button>
                        <button className="flex flex-col items-center gap-3 p-4 rounded-2xl border-2 border-gray-100 hover:border-[#119698]/50 hover:bg-gray-50 text-gray-600 transition-all">
                            <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm border border-gray-100">
                                <Stethoscope className="w-6 h-6" />
                            </div>
                            <span className="font-bold">زيارة منزلية</span>
                        </button>
                    </div>
                </div>

                {/* Details Form */}
                <div className="space-y-6">
                    <div className="space-y-2">
                        <Label className="font-bold text-gray-700">عنوان الموعد (اختياري)</Label>
                        <Input placeholder="مثال: جلسة علاج طبيعي" className="h-12 rounded-xl" />
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label className="font-bold text-gray-700">التاريخ</Label>
                            <div className="relative">
                                <Input type="date" className="h-12 rounded-xl" />
                                <CalendarIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label className="font-bold text-gray-700">الوقت</Label>
                            <div className="relative">
                                <Input type="time" className="h-12 rounded-xl" />
                                <Clock className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 pointer-events-none" />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <Label className="font-bold text-gray-700">اختر الأخصائي</Label>
                        <select className="w-full h-12 rounded-xl border border-gray-200 bg-white px-3 font-medium focus:ring-[#119698] focus:border-[#119698]">
                            <option>د. سارة الأحمد (علاج طبيعي)</option>
                            <option>د. محمد علي (علاج وظيفي)</option>
                            <option>د. ليلى خالد (تخاطب)</option>
                        </select>
                    </div>

                    <div className="space-y-2">
                        <Label className="font-bold text-gray-700">ملاحظات إضافية</Label>
                        <textarea className="w-full min-h-[100px] rounded-xl border border-gray-200 p-3 font-medium focus:ring-[#119698] focus:border-[#119698]" placeholder="اكتب أي تفاصيل تود إخبار الطبيب بها..."></textarea>
                    </div>
                </div>

                <div className="flex gap-4 pt-4 border-t border-gray-50">
                    <Button className="flex-1 h-14 bg-[#119698] hover:bg-[#0d7a7c] text-white text-lg font-bold rounded-xl shadow-lg">
                        تأكيد الحجز
                    </Button>
                    <Link href="/schedule">
                        <Button variant="outline" className="h-14 px-8 rounded-xl font-bold border-gray-200 hover:bg-gray-50">
                            إلغاء
                        </Button>
                    </Link>
                </div>

            </CardContent>
        </Card>
      </div>
    </RafeeqLayout>
  );
}