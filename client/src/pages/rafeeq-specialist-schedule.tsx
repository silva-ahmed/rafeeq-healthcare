import RafeeqSpecialistLayout from "@/components/rafeeq-specialist-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar as CalendarIcon, Clock, ChevronLeft, ChevronRight, Plus, MapPin, Video, User } from "lucide-react";
import { useState } from "react";

const days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const dates = Array.from({ length: 31 }, (_, i) => i + 1);

const appointments = [
  { id: 1, title: "جلسة علاج طبيعي", patient: "أحمد إبراهيم", time: "09:00 - 10:00", type: "physical", status: "completed" },
  { id: 2, title: "استشارة أولية", patient: "ليلى خالد", time: "10:30 - 11:30", type: "online", status: "active" },
  { id: 3, title: "متابعة دورية", patient: "عمر فاروق", time: "12:00 - 12:30", type: "physical", status: "upcoming" },
  { id: 4, title: "علاج وظيفي", patient: "سارة محمد", time: "14:00 - 15:00", type: "physical", status: "upcoming" },
  { id: 5, title: "تقييم حالة", patient: "يوسف علي", time: "16:00 - 17:00", type: "online", status: "upcoming" },
];

export default function RafeeqSpecialistSchedule() {
  const [selectedDate, setSelectedDate] = useState(22);

  return (
    <RafeeqSpecialistLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">جدول المواعيد 📅</h1>
                <p className="text-gray-500 font-medium">إدارة حجوزاتك ومواعيد المرضى</p>
            </div>
            <div className="flex gap-3">
                <Button variant="outline" className="rounded-xl font-bold border-gray-200">
                    <CalendarIcon className="w-5 h-5 ml-2" />
                    عرض شهري
                </Button>
                <Button className="bg-[#2EC4B6] hover:bg-[#25a094] text-white rounded-xl shadow-lg font-bold">
                    <Plus className="w-5 h-5 ml-2" />
                    إضافة موعد
                </Button>
            </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Calendar Strip & Timeline */}
            <div className="lg:col-span-2 space-y-6">
                <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-xl text-gray-800">يناير 2026</h3>
                        <div className="flex gap-2">
                            <Button size="icon" variant="outline" className="rounded-full w-8 h-8"><ChevronRight className="w-4 h-4" /></Button>
                            <Button size="icon" variant="outline" className="rounded-full w-8 h-8"><ChevronLeft className="w-4 h-4" /></Button>
                        </div>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {dates.slice(18, 25).map((date, i) => (
                            <button 
                                key={date} 
                                onClick={() => setSelectedDate(date)}
                                className={`flex flex-col items-center justify-center min-w-[70px] h-[90px] rounded-2xl border-2 transition-all ${
                                    selectedDate === date 
                                    ? "bg-[#2EC4B6] border-[#2EC4B6] text-white shadow-lg shadow-[#2EC4B6]/30 scale-105" 
                                    : "bg-white border-gray-100 text-gray-600 hover:border-[#2EC4B6]/30 hover:bg-gray-50"
                                }`}
                            >
                                <span className={`text-xs font-bold mb-1 ${selectedDate === date ? "text-white/80" : "text-gray-400"}`}>
                                    {days[i % 7]}
                                </span>
                                <span className="text-2xl font-black">{date}</span>
                            </button>
                        ))}
                    </div>
                </div>

                <div className="space-y-4">
                    <h3 className="font-bold text-lg text-gray-700 flex items-center gap-2">
                        <Clock className="w-5 h-5 text-[#2EC4B6]" />
                        جدول {selectedDate} يناير
                    </h3>
                    
                    {appointments.map((apt) => (
                        <Card key={apt.id} className={`border-none shadow-sm rounded-[20px] transition-all group ${apt.status === 'active' ? 'bg-[#2EC4B6] text-white shadow-xl shadow-[#2EC4B6]/20' : 'bg-white hover:shadow-md'}`}>
                            <CardContent className="p-5 flex flex-col md:flex-row md:items-center gap-6">
                                <div className={`min-w-[120px] text-center border-l ${apt.status === 'active' ? 'border-white/20' : 'border-gray-100'} pl-6 py-2`}>
                                    <p className="text-lg font-black">{apt.time.split(" - ")[0]}</p>
                                    <p className={`text-xs font-bold ${apt.status === 'active' ? 'text-white/80' : 'text-gray-400'}`}>إلى {apt.time.split(" - ")[1]}</p>
                                </div>
                                
                                <div className="flex-1">
                                    <div className="flex items-center gap-2 mb-1">
                                        <h4 className="font-bold text-lg">{apt.title}</h4>
                                        {apt.type === 'online' && <span className="bg-purple-100 text-purple-700 text-[10px] px-2 py-0.5 rounded-full font-bold">أونلاين</span>}
                                    </div>
                                    <div className={`flex items-center gap-4 text-sm font-medium ${apt.status === 'active' ? 'text-white/90' : 'text-gray-500'}`}>
                                        <span className="flex items-center gap-1"><User className="w-4 h-4" /> {apt.patient}</span>
                                        <span className="flex items-center gap-1">
                                            {apt.type === 'online' ? <Video className="w-4 h-4" /> : <MapPin className="w-4 h-4" />} 
                                            {apt.type === 'online' ? 'مكالمة فيديو' : 'العيادة الرئيسية'}
                                        </span>
                                    </div>
                                </div>

                                <div>
                                    {apt.status === 'active' ? (
                                        <Button className="bg-white text-[#2EC4B6] hover:bg-gray-50 font-bold rounded-xl shadow-lg">
                                            انضمام للجلسة
                                        </Button>
                                    ) : apt.status === 'completed' ? (
                                        <Button variant="ghost" className="text-white bg-green-500 hover:bg-green-600 rounded-xl font-bold cursor-default">
                                            مكتمل
                                        </Button>
                                    ) : (
                                        <Button variant="outline" className="border-gray-200 rounded-xl font-bold">
                                            تعديل
                                        </Button>
                                    )}
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Availability Widget */}
            <div className="space-y-6">
                <Card className="rounded-[24px] border-none bg-gradient-to-b from-[#2EC4B6] to-[#208b81] text-white shadow-xl">
                    <CardContent className="p-6">
                        <h3 className="font-bold text-xl mb-6">إحصائيات اليوم</h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm border border-white/20">
                                <span className="block text-3xl font-black mb-1">5</span>
                                <span className="text-sm opacity-80">إجمالي المواعيد</span>
                            </div>
                            <div className="bg-white/10 rounded-2xl p-4 text-center backdrop-blur-sm border border-white/20">
                                <span className="block text-3xl font-black mb-1">4.5</span>
                                <span className="text-sm opacity-80">ساعات العمل</span>
                            </div>
                        </div>
                        <div className="mt-6 pt-6 border-t border-white/20">
                            <div className="flex justify-between items-center mb-2">
                                <span className="font-bold">وقت الفراغ القادم</span>
                                <span className="bg-white text-[#2EC4B6] px-2 py-0.5 rounded-md text-sm font-black">12:30 م</span>
                            </div>
                            <p className="text-white/60 text-sm">لمدة 90 دقيقة</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

        </div>
      </div>
    </RafeeqSpecialistLayout>
  );
}