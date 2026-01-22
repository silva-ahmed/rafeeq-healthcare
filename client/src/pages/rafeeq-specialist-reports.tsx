import RafeeqSpecialistLayout from "@/components/rafeeq-specialist-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, FileText, Check, Clock, User, Download, Filter } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const reports = [
    { id: 1, patient: "أحمد إبراهيم", title: "تقرير التطور الشهري", date: "22 يناير 2026", status: "pending", type: "progress" },
    { id: 2, patient: "ليلى خالد", title: "تقييم مبدئي", date: "21 يناير 2026", status: "signed", type: "assessment" },
    { id: 3, patient: "عمر فاروق", title: "وصفة طبية", date: "20 يناير 2026", status: "signed", type: "prescription" },
    { id: 4, patient: "سارة محمد", title: "خطة علاجية", date: "19 يناير 2026", status: "draft", type: "plan" },
];

export default function RafeeqSpecialistReports() {
  return (
    <RafeeqSpecialistLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">التقارير الطبية 📋</h1>
                <p className="text-gray-500 font-medium">مراجعة وإصدار التقارير الطبية للمرضى</p>
            </div>
            <Button className="bg-[#2EC4B6] hover:bg-[#25a094] text-white rounded-xl shadow-lg font-bold gap-2">
                <FileText className="w-5 h-5" />
                إنشاء تقرير جديد
            </Button>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-[24px] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
                <Input placeholder="ابحث باسم المريض أو عنوان التقرير..." className="h-12 bg-gray-50 border-transparent rounded-xl pr-12 text-lg focus:bg-white focus:border-[#2EC4B6] transition-all" />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
            <div className="flex gap-2">
                <Button variant="outline" className="h-12 rounded-xl border-gray-200 hover:border-[#2EC4B6] hover:text-[#2EC4B6] font-bold gap-2">
                    <Filter className="w-4 h-4" />
                    تصفية
                </Button>
            </div>
        </div>

        <div className="grid lg:grid-cols-1 gap-4">
            {reports.map((report) => (
                <Card key={report.id} className="border border-gray-100 shadow-sm hover:shadow-md transition-all rounded-[20px] bg-white group cursor-pointer">
                    <CardContent className="p-6 flex flex-col md:flex-row items-center gap-6">
                        <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border-2 shrink-0 ${
                            report.status === 'pending' ? 'bg-orange-50 border-orange-100 text-orange-600' :
                            report.status === 'signed' ? 'bg-green-50 border-green-100 text-green-600' :
                            'bg-gray-50 border-gray-200 text-gray-500'
                        }`}>
                            <FileText className="w-7 h-7" />
                        </div>
                        
                        <div className="flex-1 space-y-1 text-center md:text-right">
                            <div className="flex items-center justify-center md:justify-start gap-3">
                                <h3 className="font-bold text-lg text-gray-900">{report.title}</h3>
                                <Badge className={`rounded-lg border-0 ${
                                    report.status === 'pending' ? 'bg-orange-100 text-orange-700 hover:bg-orange-200' :
                                    report.status === 'signed' ? 'bg-green-100 text-green-700 hover:bg-green-200' :
                                    'bg-gray-100 text-gray-700 hover:bg-gray-200'
                                }`}>
                                    {report.status === 'pending' ? 'بانتظار التوقيع' : report.status === 'signed' ? 'تم التوقيع' : 'مسودة'}
                                </Badge>
                            </div>
                            <div className="flex items-center justify-center md:justify-start gap-4 text-sm font-medium text-gray-500">
                                <span className="flex items-center gap-1"><User className="w-4 h-4" /> المريض: {report.patient}</span>
                                <span className="flex items-center gap-1"><Clock className="w-4 h-4" /> {report.date}</span>
                            </div>
                        </div>

                        <div className="flex gap-2 w-full md:w-auto">
                            {report.status === 'pending' ? (
                                <Button className="flex-1 md:flex-none bg-[#2EC4B6] hover:bg-[#25a094] text-white rounded-xl font-bold">
                                    مراجعة وتوقيع
                                </Button>
                            ) : (
                                <Button variant="outline" className="flex-1 md:flex-none border-gray-200 rounded-xl font-bold hover:bg-gray-50">
                                    عرض
                                </Button>
                            )}
                            <Button variant="ghost" size="icon" className="rounded-xl hover:bg-[#2EC4B6]/10 hover:text-[#2EC4B6]">
                                <Download className="w-5 h-5" />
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