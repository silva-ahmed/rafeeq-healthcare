import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar as CalendarIcon, Clock, MapPin, Video, ChevronLeft, ChevronRight, Plus } from "lucide-react";
import { useState } from "react";

const days = ["الأحد", "الاثنين", "الثلاثاء", "الأربعاء", "الخميس", "الجمعة", "السبت"];
const dates = Array.from({ length: 31 }, (_, i) => i + 1);

const events = [
  { id: 1, title: "جلسة علاج طبيعي", time: "10:00 صباحاً", doctor: "د. سارة الأحمد", type: "physical", color: "bg-blue-100 text-blue-700 border-blue-200" },
  { id: 2, title: "تمرين منزلي: التوازن", time: "04:00 عصراً", doctor: "خطة ذاتية", type: "home", color: "bg-orange-100 text-orange-700 border-orange-200" },
  { id: 3, title: "استشارة أونلاين", time: "08:00 مساءً", doctor: "د. محمد علي", type: "online", color: "bg-purple-100 text-purple-700 border-purple-200" },
];

export default function RafeeqSchedule() {
  const [selectedDate, setSelectedDate] = useState(24);

  return (
    <RafeeqLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">الجدول الزمني 📅</h1>
                <p className="text-gray-500 font-medium">نظم مواعيد طفلك وجلساته العلاجية بكل سهولة</p>
            </div>
            <Button className="bg-[#119698] hover:bg-[#0d7a7c] text-white rounded-xl shadow-lg shadow-[#119698]/20 font-bold gap-2">
                <Plus className="w-5 h-5" />
                إضافة موعد جديد
            </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Calendar Widget */}
            <div className="lg:col-span-2 space-y-6">
                {/* Date Strip */}
                <div className="bg-white p-6 rounded-[24px] shadow-sm border border-gray-100">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-bold text-xl text-gray-800">يناير 2026</h3>
                        <div className="flex gap-2">
                            <Button size="icon" variant="outline" className="rounded-full w-8 h-8"><ChevronRight className="w-4 h-4" /></Button>
                            <Button size="icon" variant="outline" className="rounded-full w-8 h-8"><ChevronLeft className="w-4 h-4" /></Button>
                        </div>
                    </div>
                    <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
                        {dates.slice(20, 27).map((date, i) => (
                            <button 
                                key={date} 
                                onClick={() => setSelectedDate(date)}
                                className={`flex flex-col items-center justify-center min-w-[70px] h-[90px] rounded-2xl border-2 transition-all ${
                                    selectedDate === date 
                                    ? "bg-[#119698] border-[#119698] text-white shadow-lg shadow-[#119698]/30 scale-105" 
                                    : "bg-white border-gray-100 text-gray-600 hover:border-[#119698]/30 hover:bg-gray-50"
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

                {/* Timeline */}
                <div className="space-y-4">
                    <h3 className="font-bold text-lg text-gray-700">مواعيد {selectedDate} يناير</h3>
                    
                    {events.map((event) => (
                        <Card key={event.id} className="border-none shadow-sm hover:shadow-md transition-all rounded-[20px] overflow-hidden bg-white group">
                            <CardContent className="p-0 flex">
                                <div className={`w-3 ${event.color.split(" ")[0]}`}></div>
                                <div className="p-5 flex-1 flex flex-col md:flex-row md:items-center justify-between gap-4">
                                    <div className="flex items-start gap-4">
                                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center shrink-0 ${event.type === 'physical' ? 'bg-blue-50 text-blue-600' : event.type === 'home' ? 'bg-orange-50 text-orange-600' : 'bg-purple-50 text-purple-600'}`}>
                                            {event.type === 'physical' && <MapPin className="w-6 h-6" />}
                                            {event.type === 'home' && <CalendarIcon className="w-6 h-6" />}
                                            {event.type === 'online' && <Video className="w-6 h-6" />}
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-lg text-gray-900">{event.title}</h4>
                                            <p className="text-gray-500 text-sm font-medium mt-1">{event.doctor}</p>
                                        </div>
                                    </div>
                                    
                                    <div className="flex items-center gap-6">
                                        <div className="flex items-center gap-2 text-gray-500 font-bold bg-gray-50 px-3 py-1.5 rounded-lg">
                                            <Clock className="w-4 h-4" />
                                            {event.time}
                                        </div>
                                        <Button variant="ghost" size="sm" className="hidden md:flex text-[#119698] font-bold hover:bg-[#119698]/10">
                                            التفاصيل
                                        </Button>
                                    </div>
                                </div>
                            </CardContent>
                        </Card>
                    ))}
                    
                    {/* Add Empty State visual if needed */}
                    <div className="border-2 border-dashed border-gray-200 rounded-[20px] p-6 text-center text-gray-400 hover:border-[#119698]/50 hover:bg-[#119698]/5 transition-all cursor-pointer">
                        <Plus className="w-8 h-8 mx-auto mb-2 opacity-50" />
                        <p className="font-bold">لا توجد مواعيد أخرى اليوم. اضغط لإضافة موعد</p>
                    </div>
                </div>
            </div>

            {/* Sidebar Widgets */}
            <div className="space-y-6">
                <Card className="rounded-[24px] border-none bg-gradient-to-b from-[#119698] to-[#0e7c7e] text-white shadow-xl">
                    <CardContent className="p-6 text-center">
                        <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center mx-auto mb-4 backdrop-blur-sm border border-white/30">
                            <Clock className="w-8 h-8 text-white" />
                        </div>
                        <h3 className="font-bold text-xl mb-1">تذكير القادم</h3>
                        <p className="text-white/80 text-sm mb-6">لم يتبقى سوى ساعتين على موعدك</p>
                        <div className="bg-white/10 rounded-xl p-4 text-right mb-4">
                            <p className="font-bold text-lg">جلسة علاج طبيعي</p>
                            <p className="text-white/70 text-sm">10:00 صباحاً • د. سارة</p>
                        </div>
                        <Button className="w-full bg-white text-[#119698] hover:bg-gray-50 font-bold rounded-xl shadow-lg">
                            عرض التفاصيل
                        </Button>
                    </CardContent>
                </Card>

                <Card className="rounded-[24px] border border-gray-100 shadow-lg bg-white">
                    <CardContent className="p-6">
                        <h3 className="font-bold text-lg text-gray-800 mb-4">ملخص الشهر</h3>
                        <div className="space-y-4">
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500 font-medium">جلسات مكتملة</span>
                                <span className="font-bold text-green-600 bg-green-50 px-2 py-1 rounded-md">12 جلسة</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500 font-medium">مواعيد قادمة</span>
                                <span className="font-bold text-[#119698] bg-[#119698]/10 px-2 py-1 rounded-md">8 مواعيد</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                                <span className="text-gray-500 font-medium">فائتة</span>
                                <span className="font-bold text-red-500 bg-red-50 px-2 py-1 rounded-md">1 جلسة</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

        </div>
      </div>
    </RafeeqLayout>
  );
}