import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Home, Dumbbell, Calendar, User, Settings, LogOut, Bell, Menu } from "lucide-react";
import { useState } from "react";
import { Link } from "wouter";

export default function RafeeqDashboard() {
  const [activeTab, setActiveTab] = useState("home");

  return (
    <div className="min-h-screen bg-gray-50 font-sans flex" dir="rtl">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-80 bg-white border-l h-screen sticky top-0 p-6 shadow-sm z-20">
        <div className="flex items-center gap-3 px-2 mb-10">
           <div className="w-12 h-12 bg-[#119698] rounded-xl flex items-center justify-center text-white font-bold text-2xl">
             ر
           </div>
           <span className="text-2xl font-bold text-[#119698]">رَفـــيــق</span>
        </div>

        <nav className="flex-1 space-y-2">
            {[
                { id: "home", label: "الرئيسية", icon: Home },
                { id: "exercises", label: "التمارين", icon: Dumbbell },
                { id: "schedule", label: "الجدول", icon: Calendar },
                { id: "profile", label: "الملف الشخصي", icon: User },
                { id: "settings", label: "الإعدادات", icon: Settings },
            ].map((item) => (
                <button
                    key={item.id}
                    onClick={() => setActiveTab(item.id)}
                    className={`w-full flex items-center gap-4 px-4 py-4 rounded-[15px] text-lg transition-all ${
                        activeTab === item.id 
                        ? "bg-[#119698] text-white shadow-lg shadow-[#119698]/20 font-bold" 
                        : "text-gray-500 hover:bg-gray-100 font-medium"
                    }`}
                >
                    <item.icon className="w-6 h-6" />
                    {item.label}
                </button>
            ))}
        </nav>

        <button className="flex items-center gap-4 px-4 py-4 text-red-500 hover:bg-red-50 rounded-[15px] mt-auto font-medium transition-colors">
            <LogOut className="w-6 h-6" />
            تسجيل الخروج
        </button>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-4 md:p-8 lg:p-12 overflow-y-auto">
        {/* Header */}
        <header className="flex justify-between items-center mb-10">
            <div className="flex items-center gap-4">
                <div className="lg:hidden">
                    <Button size="icon" variant="ghost">
                        <Menu className="w-6 h-6" />
                    </Button>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-200">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=ibrahim" alt="User" className="w-full h-full" />
                    </div>
                    <div>
                        <h1 className="text-2xl font-bold text-[#565656]">مـــرحـــبـــــًا بـــك , إبراهيم !</h1>
                        <p className="text-gray-400">أتمنى لك يوماً سعيداً</p>
                    </div>
                </div>
            </div>
            <Button size="icon" className="rounded-full w-12 h-12 bg-white text-gray-500 shadow-sm border hover:bg-gray-50 hover:text-[#119698]">
                <Bell className="w-6 h-6" />
            </Button>
        </header>

        {/* Dashboard Widgets */}
        <div className="space-y-8">
            
            {/* Hero Card */}
            <div className="bg-[#119698] rounded-[30px] p-8 md:p-10 text-white relative overflow-hidden shadow-xl shadow-[#119698]/20 flex flex-col md:flex-row items-center justify-between gap-8">
                <div className="relative z-10 space-y-4 text-center md:text-right">
                    <h2 className="text-3xl font-bold">هيا بنا لإنجاز تمرين اليوم !</h2>
                    <p className="text-white/80 text-lg max-w-md">لديك 3 تمارين متبقية اليوم. استمر في التقدم الرائع!</p>
                    <Button className="bg-white text-[#119698] hover:bg-gray-50 px-8 py-6 text-xl rounded-[15px] font-bold shadow-lg mt-4">
                        إبــــدأ التمرن
                    </Button>
                </div>
                
                {/* Decorative circles */}
                <div className="absolute top-0 left-0 w-64 h-64 bg-white/10 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-black/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
                
                <img 
                    src="https://cdn-icons-png.flaticon.com/512/2964/2964514.png" 
                    alt="Exercise" 
                    className="w-48 h-48 object-contain relative z-10 drop-shadow-lg hidden md:block" 
                />
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* Child Profile Card */}
                <Card className="rounded-[30px] border-none shadow-lg overflow-hidden group hover:shadow-xl transition-all">
                    <CardContent className="p-0">
                        <div className="bg-[#FF9F1C]/10 p-8 flex flex-col items-center text-center space-y-4">
                            <div className="w-24 h-24 bg-white rounded-full p-2 shadow-sm">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=child1" alt="Child" className="w-full h-full rounded-full" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-[#565656]">طفلك</h3>
                                <p className="text-gray-500 mt-2 leading-relaxed">يمكنك الاطلاع أو التسجيل علي بيانات طفلك من هنا</p>
                            </div>
                            <Button className="w-full bg-[#FF9F1C] hover:bg-[#e0890e] text-white py-6 text-lg rounded-[15px] font-bold mt-4 shadow-md shadow-[#FF9F1C]/20">
                                عرض الملف
                            </Button>
                        </div>
                    </CardContent>
                </Card>

                {/* Treatment Plan Card */}
                <Card className="rounded-[30px] border-none shadow-lg overflow-hidden group hover:shadow-xl transition-all">
                    <CardContent className="p-0">
                        <div className="bg-[#2EC4B6]/10 p-8 flex flex-col items-center text-center space-y-4">
                            <div className="w-24 h-24 bg-white rounded-full flex items-center justify-center shadow-sm">
                                <Calendar className="w-12 h-12 text-[#2EC4B6]" />
                            </div>
                            <div>
                                <h3 className="text-2xl font-bold text-[#565656]">الخطة العلاجية</h3>
                                <p className="text-gray-500 mt-2 leading-relaxed">يمكنك الإطلاع على الخطة العلاجية الخاصة بك من هُنا</p>
                            </div>
                            <Button className="w-full bg-[#2EC4B6] hover:bg-[#25a094] text-white py-6 text-lg rounded-[15px] font-bold mt-4 shadow-md shadow-[#2EC4B6]/20">
                                عرض الخطة
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Help Section */}
            <div className="bg-white rounded-[30px] p-8 shadow-lg flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 bg-[#119698]/10 rounded-full flex items-center justify-center text-[#119698]">
                        <Settings className="w-8 h-8" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-[#565656]">كــيــف نــســاعــدك ؟</h3>
                        <p className="text-gray-400">تواصل مع الدعم الفني في أي وقت</p>
                    </div>
                </div>
                <Button variant="ghost" className="text-[#119698] font-bold text-lg">
                    تواصل معنا
                </Button>
            </div>

        </div>
      </main>
    </div>
  );
}