import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FileText, Download, Calendar, Activity, ChevronLeft, Plus } from "lucide-react";

const reports = [
    {
        id: 1,
        title: "التقرير الشهري - يناير 2026",
        date: "22 يناير 2026",
        doctor: "د. سارة الأحمد",
        type: "progress",
        status: "new"
    },
    {
        id: 2,
        title: "نتيجة فحص الأعصاب",
        date: "15 يناير 2026",
        doctor: "د. عمر يوسف",
        type: "medical",
        status: "read"
    },
    {
        id: 3,
        title: "خطة العلاج الطبيعي المحدثة",
        date: "01 يناير 2026",
        doctor: "د. سارة الأحمد",
        type: "plan",
        status: "read"
    }
];

export default function RafeeqReports() {
  return (
    <RafeeqLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">التقارير الطبية 📋</h1>
                <p className="text-gray-500 font-medium">جميع التقارير والملفات الطبية الخاصة بطفلك في مكان واحد</p>
            </div>
            <Button className="bg-[#119698] hover:bg-[#0d7a7c] text-white rounded-xl shadow-lg font-bold gap-2">
                <Plus className="w-5 h-5" />
                رفع تقرير خارجي
            </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            
            <div className="lg:col-span-2 space-y-4">
                {reports.map((report) => (
                    <Card key={report.id} className="rounded-[24px] border border-gray-100 shadow-sm hover:shadow-md transition-all bg-white group cursor-pointer">
                        <CardContent className="p-6 flex items-center justify-between gap-4">
                            <div className="flex items-center gap-5">
                                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 ${
                                    report.type === 'progress' ? 'bg-blue-50 border-blue-100 text-blue-600' :
                                    report.type === 'medical' ? 'bg-red-50 border-red-100 text-red-600' :
                                    'bg-green-50 border-green-100 text-green-600'
                                }`}>
                                    <FileText className="w-7 h-7" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 mb-1">
                                        <h3 className="font-bold text-lg text-gray-900">{report.title}</h3>
                                        {report.status === 'new' && (
                                            <span className="bg-red-500 text-white text-[10px] px-2 py-0.5 rounded-full font-bold">جديد</span>
                                        )}
                                    </div>
                                    <p className="text-gray-500 text-sm font-medium flex items-center gap-3">
                                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {report.date}</span>
                                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                        <span>{report.doctor}</span>
                                    </p>
                                </div>
                            </div>
                            
                            <div className="flex gap-2">
                                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-[#119698]/10 hover:text-[#119698]">
                                    <Download className="w-5 h-5" />
                                </Button>
                                <Button variant="ghost" size="icon" className="rounded-xl hover:bg-gray-100">
                                    <ChevronLeft className="w-5 h-5 text-gray-400" />
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="space-y-6">
                <Card className="rounded-[24px] border-none bg-gradient-to-br from-[#1A1F71] to-[#2b329b] text-white shadow-xl relative overflow-hidden">
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <CardContent className="p-8 relative z-10">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-12 h-12 bg-white/10 rounded-xl flex items-center justify-center backdrop-blur-md border border-white/20">
                                <Activity className="w-6 h-6" />
                            </div>
                            <div>
                                <h3 className="font-bold text-lg">ملخص الحالة</h3>
                                <p className="text-white/60 text-sm">آخر تحديث: اليوم</p>
                            </div>
                        </div>
                        
                        <div className="space-y-4">
                            <div>
                                <div className="flex justify-between text-sm mb-2 font-medium">
                                    <span>الاستجابة الحركية</span>
                                    <span className="text-green-400">تحسن 15%</span>
                                </div>
                                <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-green-400 w-[75%]"></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-sm mb-2 font-medium">
                                    <span>التوازن</span>
                                    <span className="text-yellow-400">ثابت</span>
                                </div>
                                <div className="h-2 bg-black/20 rounded-full overflow-hidden">
                                    <div className="h-full bg-yellow-400 w-[60%]"></div>
                                </div>
                            </div>
                        </div>

                        <Button className="w-full mt-8 bg-white/10 hover:bg-white/20 text-white border border-white/20 rounded-xl font-bold backdrop-blur-sm">
                            طلب تقرير مفصل
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>

      </div>
    </RafeeqLayout>
  );
}