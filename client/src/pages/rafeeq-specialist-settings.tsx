import RafeeqSpecialistLayout from "@/components/rafeeq-specialist-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Bell, Lock, Globe, Moon, User } from "lucide-react";

export default function RafeeqSpecialistSettings() {
  return (
    <RafeeqSpecialistLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700 pb-10">
        
        <h1 className="text-3xl font-extrabold text-gray-900">إعدادات الحساب ⚙️</h1>

        <div className="grid gap-8">
            
            <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white overflow-hidden">
                <div className="p-6 border-b border-gray-50 bg-gray-50/50">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <User className="w-5 h-5 text-[#2EC4B6]" />
                        الملف المهني
                    </h2>
                </div>
                <CardContent className="p-6 space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label>الاسم الكامل</Label>
                            <Input defaultValue="د. سارة الأحمد" className="rounded-xl h-11" />
                        </div>
                        <div className="space-y-2">
                            <Label>التخصص</Label>
                            <Input defaultValue="علاج طبيعي أطفال" className="rounded-xl h-11" />
                        </div>
                        <div className="col-span-2 space-y-2">
                            <Label>نبذة تعريفية</Label>
                            <textarea className="w-full min-h-[100px] rounded-xl border border-gray-200 p-3 text-sm" defaultValue="أخصائية علاج طبيعي بخبرة 10 سنوات في تأهيل حالات الشلل الدماغي وتأخر النمو الحركي لدى الأطفال."></textarea>
                        </div>
                    </div>
                    <Button className="bg-[#2EC4B6] hover:bg-[#25a094] text-white rounded-xl font-bold">حفظ التغييرات</Button>
                </CardContent>
            </Card>

            <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white overflow-hidden">
                <div className="p-6 border-b border-gray-50 bg-gray-50/50">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <Bell className="w-5 h-5 text-[#2EC4B6]" />
                        الإشعارات والتنبيهات
                    </h2>
                </div>
                <CardContent className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-gray-800">تنبيهات المواعيد</p>
                            <p className="text-sm text-gray-500">استلام إشعار عند حجز موعد جديد</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-gray-800">رسائل المرضى</p>
                            <p className="text-sm text-gray-500">إشعار عند استلام رسالة جديدة</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white overflow-hidden">
                <div className="p-6 border-b border-gray-50 bg-gray-50/50">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <Lock className="w-5 h-5 text-[#2EC4B6]" />
                        الأمان
                    </h2>
                </div>
                <CardContent className="p-6 space-y-6">
                    <Button variant="outline" className="w-full justify-between h-12 rounded-xl font-medium">
                        تغيير كلمة المرور
                        <span className="text-gray-400">********</span>
                    </Button>
                </CardContent>
            </Card>

        </div>
      </div>
    </RafeeqSpecialistLayout>
  );
}