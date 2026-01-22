import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { User, Mail, Phone, MapPin, Camera, Save, Lock, FileText, Activity, ChevronLeft } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function RafeeqProfile() {
  return (
    <RafeeqLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700 pb-10">
        
        <div className="flex items-center justify-between">
            <h1 className="text-3xl font-extrabold text-gray-900">الملف الشخصي 👤</h1>
            <Button className="bg-[#119698] hover:bg-[#0d7a7c] text-white rounded-xl shadow-lg shadow-[#119698]/20 font-bold gap-2">
                <Save className="w-4 h-4" />
                حفظ التغييرات
            </Button>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            
            {/* Sidebar / User Card */}
            <div className="md:col-span-1 space-y-6">
                <Card className="rounded-[24px] border-none shadow-xl bg-white overflow-hidden text-center">
                    <div className="h-24 bg-gradient-to-r from-[#119698] to-[#0e7c7e]"></div>
                    <div className="px-6 pb-8 relative">
                        <div className="w-24 h-24 mx-auto -mt-12 rounded-2xl border-4 border-white shadow-md bg-white p-1 relative group cursor-pointer">
                            <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=ibrahim" className="w-full h-full rounded-xl" alt="Profile" />
                            <div className="absolute inset-0 bg-black/40 rounded-xl flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                                <Camera className="w-6 h-6 text-white" />
                            </div>
                        </div>
                        <h2 className="text-xl font-black text-gray-900 mt-4">إبراهيم محمد</h2>
                        <p className="text-gray-500 font-medium text-sm">ولي أمر (أحمد)</p>
                        
                        <div className="mt-6 flex flex-col gap-2">
                            <Button variant="outline" className="w-full rounded-xl font-bold border-gray-200">تغيير الصورة</Button>
                            <Button variant="ghost" className="w-full rounded-xl text-red-500 hover:text-red-600 hover:bg-red-50 font-bold">تسجيل الخروج</Button>
                        </div>
                    </div>
                </Card>

                <div className="bg-white rounded-[24px] p-2 shadow-lg border border-gray-100">
                    {["معلومات الحساب", "بيانات الطفل", "التقارير الطبية", "الأمان وكلمة المرور", "الإشعارات"].map((item, i) => (
                        <button key={i} className={`w-full text-right px-4 py-3 rounded-xl font-bold text-sm transition-all flex items-center justify-between ${i === 0 ? "bg-[#119698]/10 text-[#119698]" : "text-gray-500 hover:bg-gray-50"}`}>
                            {item}
                            <ChevronLeft className={`w-4 h-4 ${i === 0 ? "text-[#119698]" : "text-gray-300"}`} />
                        </button>
                    ))}
                </div>
            </div>

            {/* Main Form Area */}
            <div className="md:col-span-2 space-y-8">
                
                {/* Account Info */}
                <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white">
                    <CardHeader className="border-b border-gray-50 pb-4">
                        <CardTitle className="text-xl font-bold flex items-center gap-2">
                            <User className="w-5 h-5 text-[#119698]" />
                            المعلومات الأساسية
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label className="text-gray-700 font-bold">الاسم الأول</Label>
                            <Input defaultValue="إبراهيم" className="h-12 rounded-xl bg-gray-50 border-gray-100 font-medium" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-700 font-bold">اسم العائلة</Label>
                            <Input defaultValue="محمد" className="h-12 rounded-xl bg-gray-50 border-gray-100 font-medium" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-700 font-bold">البريد الإلكتروني</Label>
                            <div className="relative">
                                <Input defaultValue="ibrahim@example.com" className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 font-medium" />
                                <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-700 font-bold">رقم الجوال</Label>
                            <div className="relative">
                                <Input defaultValue="0501234567" className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 font-medium text-right" dir="ltr" />
                                <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Child Info */}
                <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white">
                    <CardHeader className="border-b border-gray-50 pb-4">
                        <CardTitle className="text-xl font-bold flex items-center gap-2">
                            <Activity className="w-5 h-5 text-[#FF9F1C]" />
                            بيانات الطفل
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="p-6 grid md:grid-cols-2 gap-6">
                        <div className="col-span-2 flex items-center gap-4 bg-orange-50 p-4 rounded-xl border border-orange-100">
                            <div className="w-16 h-16 rounded-xl overflow-hidden border-2 border-white shadow-sm">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=child1" className="w-full h-full" alt="Child" />
                            </div>
                            <div>
                                <h3 className="font-bold text-gray-900">أحمد إبراهيم</h3>
                                <p className="text-sm text-gray-500">تم التحديث: منذ أسبوع</p>
                            </div>
                            <Button variant="outline" size="sm" className="mr-auto rounded-lg border-orange-200 text-orange-700 hover:bg-orange-100 hover:text-orange-800">تحديث الصورة</Button>
                        </div>

                        <div className="space-y-2">
                            <Label className="text-gray-700 font-bold">تاريخ الميلاد</Label>
                            <Input type="date" className="h-12 rounded-xl bg-gray-50 border-gray-100 font-medium" />
                        </div>
                        <div className="space-y-2">
                            <Label className="text-gray-700 font-bold">التشخيص الطبي</Label>
                            <div className="relative">
                                <Input defaultValue="شلل دماغي تشنجي" className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 font-medium" />
                                <FileText className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>
                        </div>
                        <div className="col-span-2 space-y-2">
                            <Label className="text-gray-700 font-bold">ملاحظات صحية إضافية</Label>
                            <textarea className="w-full min-h-[100px] rounded-xl bg-gray-50 border-gray-100 p-4 font-medium focus:ring-[#119698] focus:border-[#119698] resize-none" placeholder="اكتب أي ملاحظات مهمة عن حالة الطفل..."></textarea>
                        </div>
                    </CardContent>
                </Card>

            </div>
        </div>
      </div>
    </RafeeqLayout>
  );
}