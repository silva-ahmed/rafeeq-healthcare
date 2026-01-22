import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Calendar, ChevronLeft, Activity, Play, CheckCircle2, TrendingUp, Clock } from "lucide-react";
import RafeeqLayout from "@/components/rafeeq-layout";

export default function RafeeqDashboard() {
  return (
    <RafeeqLayout>
        <div className="animate-in fade-in duration-700 space-y-8">
            
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-2">
                <div>
                    <h1 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">مـــرحـــبـــــًا بـــك , إبراهيم 👋</h1>
                    <p className="text-gray-500 font-medium">دعنا نواصل التقدم الرائع الذي حققه طفلك اليوم.</p>
                </div>
                <div className="text-left hidden md:block">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">تاريخ اليوم</p>
                    <p className="text-xl font-bold text-gray-800">22 يناير 2026</p>
                </div>
            </div>

            {/* Hero Card - Today's Plan */}
            <div className="bg-[#119698] rounded-[32px] p-8 md:p-12 text-white relative overflow-hidden shadow-2xl shadow-[#119698]/20 group border border-[#119698]/50">
                <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-10">
                    
                    <div className="space-y-6 text-center md:text-right w-full md:w-2/3">
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-bold border border-white/20 text-white/90">
                            <Activity className="w-4 h-4" />
                            جلسة اليوم: العلاج الطبيعي
                        </div>
                        <h2 className="text-3xl md:text-5xl font-extrabold leading-tight tracking-tight">
                            جاهز للتمرين؟ <br/> 
                            <span className="opacity-90">تبقت خطوة واحدة لإكمال الهدف!</span>
                        </h2>
                        <div className="flex flex-wrap gap-4 justify-center md:justify-start pt-4">
                            <Button className="bg-white text-[#119698] hover:bg-gray-50 px-10 py-7 text-xl rounded-2xl font-extrabold shadow-xl transition-all hover:-translate-y-1 hover:shadow-2xl">
                                <Play className="ml-3 w-6 h-6 fill-current" />
                                إبــــدأ التمرن
                            </Button>
                            <Button variant="outline" className="border-2 border-white/30 text-white hover:bg-white/10 hover:border-white px-8 py-7 text-xl rounded-2xl font-bold backdrop-blur-sm transition-all">
                                تفاصيل الجلسة
                            </Button>
                        </div>
                    </div>
                    
                    {/* Progress Circle */}
                    <div className="relative z-10">
                        <div className="w-48 h-48 relative flex items-center justify-center">
                            {/* Background Circle */}
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="12" fill="transparent" className="text-white/10" />
                                <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="12" fill="transparent" strokeDasharray="283" strokeDashoffset="70" strokeLinecap="round" className="text-[#FF9F1C] drop-shadow-[0_0_10px_rgba(255,159,28,0.5)]" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center text-white">
                                <span className="text-5xl font-black tracking-tight">75%</span>
                                <span className="text-sm font-bold opacity-80 mt-1">إنجاز</span>
                            </div>
                        </div>
                    </div>
                </div>
                
                {/* Background Decoration */}
                <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-white/10 rounded-full blur-[100px]"></div>
                <div className="absolute -top-32 -right-32 w-96 h-96 bg-white/5 rounded-full blur-[100px]"></div>
            </div>

            {/* Dashboard Grid */}
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                
                {/* Child Profile Card */}
                <Card className="rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#119698]/20 transition-all duration-300 overflow-hidden cursor-pointer group bg-white h-full">
                    <CardContent className="p-0 h-full flex flex-col">
                        <div className="bg-[#FF9F1C]/5 p-8 flex items-center gap-5 border-b border-[#FF9F1C]/10">
                            <div className="w-20 h-20 rounded-[20px] border-4 border-white shadow-lg overflow-hidden bg-white shrink-0">
                                 <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=child1" alt="Child" className="w-full h-full" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-gray-900 mb-1">أحمد</h3>
                                <div className="flex items-center gap-2 text-sm font-medium text-gray-500 bg-white/50 px-3 py-1 rounded-full w-fit">
                                    <span>5 سنوات</span>
                                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                    <span>شلل دماغي تشنجي</span>
                                </div>
                            </div>
                        </div>
                        <div className="p-8 flex-1 flex flex-col justify-between space-y-6">
                            <div>
                                <div className="flex justify-between items-center mb-3">
                                    <span className="text-gray-600 font-bold flex items-center gap-2">
                                        <TrendingUp className="w-5 h-5 text-[#FF9F1C]" />
                                        التقدم العام
                                    </span>
                                    <span className="text-[#FF9F1C] font-black bg-[#FF9F1C]/10 px-3 py-1 rounded-lg text-sm">جيد جداً</span>
                                </div>
                                <div className="h-4 w-full bg-gray-100 rounded-full overflow-hidden">
                                    <div className="h-full bg-[#FF9F1C] w-[65%] rounded-full shadow-[0_0_10px_rgba(255,159,28,0.3)]"></div>
                                </div>
                            </div>
                            <Button variant="ghost" className="w-full justify-between bg-gray-50 hover:bg-[#FF9F1C] text-gray-600 hover:text-white font-bold transition-all rounded-2xl h-14 px-6 group-hover:shadow-lg group-hover:shadow-[#FF9F1C]/20">
                                عرض الملف الكامل
                                <ChevronLeft className="w-5 h-5" />
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Next Appointment Card */}
                <Card className="rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#119698]/20 transition-all duration-300 overflow-hidden bg-white h-full">
                    <CardContent className="p-8 h-full flex flex-col">
                        <div className="flex items-center justify-between mb-8">
                            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#119698]/10 rounded-xl flex items-center justify-center text-[#119698]">
                                    <Calendar className="w-5 h-5" />
                                </div>
                                الموعد القادم
                            </h3>
                            <span className="bg-green-100 text-green-700 text-xs font-black px-3 py-1.5 rounded-lg border border-green-200">مؤكد</span>
                        </div>
                        
                        <div className="flex items-start gap-5 mb-8 bg-gray-50 p-5 rounded-2xl border border-gray-100">
                            <div className="bg-white rounded-xl p-3 text-center min-w-[70px] shadow-sm border border-gray-100">
                                <span className="block text-xs text-gray-400 font-black uppercase mb-1">يناير</span>
                                <span className="block text-3xl font-black text-[#119698]">24</span>
                            </div>
                            <div className="space-y-1">
                                <h4 className="font-bold text-gray-900 text-lg">د. سارة محمد</h4>
                                <p className="text-[#119698] text-sm font-medium">أخصائي علاج طبيعي</p>
                                <div className="flex items-center gap-2 text-gray-400 text-xs font-bold mt-2">
                                    <Clock className="w-3 h-3" />
                                    10:00 صباحاً • عيادة الأمل
                                </div>
                            </div>
                        </div>
                        
                        <div className="flex gap-3 mt-auto">
                            <Button className="flex-1 bg-[#119698] hover:bg-[#0d7a7c] text-white rounded-xl h-12 font-bold shadow-lg shadow-[#119698]/20">
                                تأكيد الحضور
                            </Button>
                            <Button variant="outline" className="flex-1 rounded-xl h-12 border-2 border-gray-100 hover:border-gray-200 hover:bg-gray-50 font-bold text-gray-600">
                                تغيير
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Achievements Card */}
                <Card className="rounded-[32px] border border-gray-100 shadow-sm hover:shadow-xl hover:border-green-200 transition-all duration-300 overflow-hidden bg-white h-full">
                    <CardContent className="p-8 h-full flex flex-col">
                        <div className="flex items-center gap-3 mb-8">
                            <div className="w-10 h-10 bg-green-100 rounded-xl flex items-center justify-center text-green-600">
                                <CheckCircle2 className="w-5 h-5" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900">إنجازات الأسبوع</h3>
                        </div>
                        
                        <div className="space-y-4 flex-1">
                            {[
                                { title: "أكمل 5 جلسات علاجية", done: true },
                                { title: "سجل فيديو التطور الأسبوعي", done: true },
                                { title: "تحديث البيانات الطبية", done: false }
                            ].map((item, i) => (
                                <div key={i} className={`flex items-center gap-4 p-4 rounded-2xl border transition-all ${item.done ? "bg-green-50/50 border-green-100" : "bg-white border-gray-100"}`}>
                                    <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border-2 ${item.done ? "bg-green-500 border-green-500 text-white" : "bg-transparent border-gray-200 text-transparent"}`}>
                                        <CheckCircle2 className="w-3 h-3" />
                                    </div>
                                    <span className={`font-bold ${item.done ? "text-green-800 line-through decoration-green-300" : "text-gray-500"}`}>{item.title}</span>
                                </div>
                            ))}
                        </div>
                        
                        <Button variant="link" className="w-full text-[#119698] font-bold mt-6 hover:bg-[#119698]/5 rounded-xl h-12 no-underline hover:no-underline">
                            عرض كل الإنجازات
                            <ChevronLeft className="w-4 h-4 mr-2" />
                        </Button>
                    </CardContent>
                </Card>

            </div>
        </div>
    </RafeeqLayout>
  );
}