import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Bell, Lock, Globe, Moon, Smartphone, LogOut } from "lucide-react";

export default function RafeeqSettings() {
  return (
    <RafeeqLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700 pb-10">
        
        <h1 className="text-3xl font-extrabold text-gray-900">الإعدادات ⚙️</h1>

        <div className="grid gap-8">
            
            <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white overflow-hidden">
                <div className="p-6 border-b border-gray-50 bg-gray-50/50">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <Bell className="w-5 h-5 text-[#119698]" />
                        تفضيلات الإشعارات
                    </h2>
                </div>
                <CardContent className="p-6 space-y-6">
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-gray-800">تذكير بمواعيد الجلسات</p>
                            <p className="text-sm text-gray-500">استلام تنبيه قبل الموعد بساعة</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-gray-800">تحديثات التقارير الطبية</p>
                            <p className="text-sm text-gray-500">إشعار عند إضافة تقرير جديد</p>
                        </div>
                        <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-gray-800">نصائح يومية</p>
                            <p className="text-sm text-gray-500">استلام نصائح عامة من المساعد الذكي</p>
                        </div>
                        <Switch />
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white overflow-hidden">
                <div className="p-6 border-b border-gray-50 bg-gray-50/50">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <Globe className="w-5 h-5 text-[#119698]" />
                        اللغة والمظهر
                    </h2>
                </div>
                <CardContent className="p-6 space-y-6">
                     <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-gray-800">لغة التطبيق</p>
                            <p className="text-sm text-gray-500">اللغة الحالية: العربية</p>
                        </div>
                        <Button variant="outline" className="font-bold rounded-xl">تغيير</Button>
                    </div>
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-bold text-gray-800">الوضع الليلي</p>
                            <p className="text-sm text-gray-500">تحويل مظهر التطبيق للداكن</p>
                        </div>
                        <Switch />
                    </div>
                </CardContent>
            </Card>

            <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white overflow-hidden">
                <div className="p-6 border-b border-gray-50 bg-gray-50/50">
                    <h2 className="text-lg font-bold flex items-center gap-2">
                        <Lock className="w-5 h-5 text-[#119698]" />
                        الخصوصية والأمان
                    </h2>
                </div>
                <CardContent className="p-6 space-y-6">
                    <Button variant="outline" className="w-full justify-between h-12 rounded-xl font-medium">
                        تغيير كلمة المرور
                        <span className="text-gray-400">********</span>
                    </Button>
                    <Button variant="outline" className="w-full justify-between h-12 rounded-xl font-medium text-red-500 hover:text-red-600 hover:bg-red-50 border-red-100">
                        حذف الحساب
                    </Button>
                </CardContent>
            </Card>

        </div>
      </div>
    </RafeeqLayout>
  );
}