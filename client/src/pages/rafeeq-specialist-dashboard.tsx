import RafeeqSpecialistLayout from "@/components/rafeeq-specialist-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Activity, Calendar, Clock, Users, ChevronLeft, TrendingUp, CheckCircle2 } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function RafeeqSpecialistDashboard() {
  return (
    <RafeeqSpecialistLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-4 mb-2">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2 tracking-tight">مرحباً دكتورة سارة 👋</h1>
                <p className="text-gray-500 font-medium">لديك 5 مواعيد اليوم و 3 تقارير بانتظار المراجعة.</p>
            </div>
            <div className="text-left hidden md:block">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-1">تاريخ اليوم</p>
                <p className="text-xl font-bold text-gray-800">22 يناير 2026</p>
            </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
                { label: "إجمالي المرضى", value: "124", icon: Users, color: "text-blue-600", bg: "bg-blue-50" },
                { label: "مواعيد اليوم", value: "5", icon: Calendar, color: "text-[#2EC4B6]", bg: "bg-[#2EC4B6]/10" },
                { label: "تقارير معلقة", value: "3", icon: Activity, color: "text-orange-500", bg: "bg-orange-50" },
                { label: "التقييم العام", value: "4.9", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" },
            ].map((stat, i) => (
                <Card key={i} className="border-none shadow-sm hover:shadow-md transition-all rounded-[24px]">
                    <CardContent className="p-6 flex items-center justify-between">
                        <div>
                            <p className="text-gray-500 font-bold text-sm mb-1">{stat.label}</p>
                            <h3 className="text-3xl font-black text-gray-900">{stat.value}</h3>
                        </div>
                        <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${stat.bg}`}>
                            <stat.icon className={`w-6 h-6 ${stat.color}`} />
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Upcoming Appointments */}
            <div className="lg:col-span-2 space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">مواعيد اليوم</h2>
                    <Button variant="ghost" className="text-[#2EC4B6] font-bold hover:bg-[#2EC4B6]/10 rounded-xl">عرض الجدول الكامل</Button>
                </div>

                <div className="space-y-4">
                    {[
                        { time: "09:00 ص", patient: "أحمد إبراهيم", type: "علاج طبيعي", status: "completed" },
                        { time: "10:30 ص", patient: "ليلى خالد", type: "استشارة أولية", status: "active" },
                        { time: "12:00 م", patient: "عمر فاروق", type: "متابعة دورية", status: "upcoming" },
                        { time: "02:00 م", patient: "سارة محمد", type: "علاج وظيفي", status: "upcoming" },
                    ].map((apt, i) => (
                        <Card key={i} className={`border-none shadow-sm rounded-[20px] transition-all group ${apt.status === 'active' ? 'bg-[#2EC4B6] text-white shadow-xl shadow-[#2EC4B6]/20' : 'bg-white hover:shadow-md'}`}>
                            <CardContent className="p-5 flex items-center justify-between">
                                <div className="flex items-center gap-5">
                                    <div className={`text-center min-w-[60px] ${apt.status === 'active' ? 'text-white' : 'text-gray-900'}`}>
                                        <p className={`text-lg font-black`}>{apt.time.split(" ")[0]}</p>
                                        <p className={`text-xs font-bold ${apt.status === 'active' ? 'text-white/80' : 'text-gray-400'}`}>{apt.time.split(" ")[1]}</p>
                                    </div>
                                    <div className={`w-0.5 h-10 ${apt.status === 'active' ? 'bg-white/20' : 'bg-gray-100'}`}></div>
                                    <div className="flex items-center gap-4">
                                        <Avatar className={`h-12 w-12 border-2 ${apt.status === 'active' ? 'border-white/30' : 'border-gray-50'}`}>
                                            <AvatarImage src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i*12}`} />
                                            <AvatarFallback>PT</AvatarFallback>
                                        </Avatar>
                                        <div>
                                            <h3 className={`font-bold text-lg ${apt.status === 'active' ? 'text-white' : 'text-gray-900'}`}>{apt.patient}</h3>
                                            <p className={`text-sm font-medium ${apt.status === 'active' ? 'text-white/80' : 'text-gray-500'}`}>{apt.type}</p>
                                        </div>
                                    </div>
                                </div>
                                
                                {apt.status === 'active' ? (
                                    <Button className="bg-white text-[#2EC4B6] hover:bg-gray-50 font-bold rounded-xl shadow-lg animate-pulse">
                                        بدء الجلسة الآن
                                    </Button>
                                ) : apt.status === 'completed' ? (
                                    <div className="flex items-center gap-2 text-green-500 bg-green-50 px-3 py-1.5 rounded-lg font-bold">
                                        <CheckCircle2 className="w-4 h-4" />
                                        مكتمل
                                    </div>
                                ) : (
                                    <Button variant="outline" className="rounded-xl font-bold border-gray-200">التفاصيل</Button>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>

            {/* Recent Activity / Requests */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h2 className="text-xl font-bold text-gray-900">طلبات جديدة</h2>
                </div>
                
                <Card className="border-none shadow-lg bg-white rounded-[24px] overflow-hidden">
                    <CardContent className="p-0">
                        {[
                            { name: "أميرة حسن", type: "طلب استشارة", time: "منذ 10 دقائق" },
                            { name: "خالد يوسف", type: "تجديد وصفة", time: "منذ 30 دقيقة" },
                            { name: "نورة علي", type: "تقرير طبي", time: "منذ ساعة" },
                        ].map((req, i) => (
                            <div key={i} className="p-5 border-b border-gray-50 hover:bg-gray-50 transition-colors flex items-center justify-between last:border-0">
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center font-bold text-gray-500 text-sm">
                                        {req.name.charAt(0)}
                                    </div>
                                    <div>
                                        <h4 className="font-bold text-gray-900 text-sm">{req.name}</h4>
                                        <p className="text-gray-500 text-xs font-medium">{req.type}</p>
                                    </div>
                                </div>
                                <span className="text-gray-400 text-xs font-medium">{req.time}</span>
                            </div>
                        ))}
                        <div className="p-4 bg-gray-50">
                            <Button variant="ghost" className="w-full text-[#2EC4B6] font-bold hover:bg-[#2EC4B6]/10 rounded-xl">
                                عرض كل الطلبات
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                <Card className="border-none shadow-md bg-gradient-to-br from-[#2EC4B6] to-[#25a094] text-white rounded-[24px] overflow-hidden relative">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <CardContent className="p-6 relative z-10 text-center">
                        <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-xl flex items-center justify-center mx-auto mb-4 border border-white/30">
                            <Clock className="w-6 h-6 text-white" />
                        </div>
                        <h3 className="font-bold text-lg mb-2">تذكير إداري</h3>
                        <p className="text-white/80 text-sm mb-6">يرجى تسليم التقرير الشهري للمرضى قبل نهاية الأسبوع.</p>
                        <Button className="w-full bg-white text-[#2EC4B6] hover:bg-gray-100 font-bold rounded-xl shadow-lg">
                            إرسال التقارير
                        </Button>
                    </CardContent>
                </Card>
            </div>

        </div>
      </div>
    </RafeeqSpecialistLayout>
  );
}