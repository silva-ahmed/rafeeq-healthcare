import { Link, useLocation } from "wouter";
import { 
  Home, 
  Calendar, 
  User, 
  LogOut, 
  Bell, 
  Menu,
  MessageCircle,
  Users,
  FileText,
  Settings,
  X,
  ClipboardList
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetClose } from "@/components/ui/sheet";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function RafeeqSpecialistLayout({ children }: { children: React.ReactNode }) {
  const [location] = useLocation();
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const navItems = [
    { id: "/specialist-dashboard", label: "الرئيسية", icon: Home },
    { id: "/specialist-patients", label: "ملفات المرضى", icon: Users },
    { id: "/specialist-schedule", label: "جدول المواعيد", icon: Calendar },
    { id: "/specialist-reports", label: "التقارير الطبية", icon: FileText },
    { id: "/specialist-chat", label: "الرسائل", icon: MessageCircle },
    { id: "/specialist-settings", label: "الإعدادات", icon: Settings },
    { id: "/specialist-profile", label: "الملف الشخصي", icon: User },
  ];

  const isActive = (path: string) => location === path;

  return (
    <div className="flex h-screen bg-[#F8FAFC] font-sans text-right overflow-hidden" dir="rtl">
      
      {/* Sidebar - Desktop */}
      <aside className="hidden lg:flex flex-col w-[280px] bg-white border-l border-gray-100 h-full flex-shrink-0 z-30 shadow-[4px_0_24px_rgba(0,0,0,0.02)] overflow-y-auto scrollbar-hide">
        <div className="p-6 pb-2 sticky top-0 bg-white z-10">
            <div className="flex items-center gap-3 px-2 mb-6">
                <div className="w-10 h-10 bg-[#2EC4B6] rounded-[14px] flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-[#2EC4B6]/20">
                    ر
                </div>
                <div className="flex flex-col">
                    <span className="text-2xl font-extrabold text-[#2EC4B6] tracking-tight leading-none">رَفـــيــق</span>
                    <span className="text-xs font-bold text-gray-400 mt-1">للأخصائيين</span>
                </div>
            </div>
        </div>

        <nav className="flex-1 px-4 space-y-1.5 pb-6">
            {navItems.map((item) => (
                <Link key={item.id} href={item.id}>
                    <a className={`w-full flex items-center gap-4 px-5 py-3.5 rounded-[16px] text-[15px] transition-all duration-200 group ${
                        isActive(item.id) 
                        ? "bg-[#2EC4B6] text-white shadow-lg shadow-[#2EC4B6]/20 font-bold translate-x-[-4px]" 
                        : "text-gray-500 hover:bg-gray-50 hover:text-[#2EC4B6] font-bold"
                    }`}>
                        <item.icon className={`w-5 h-5 transition-transform duration-200 ${isActive(item.id) ? "scale-110" : "group-hover:scale-110"}`} />
                        {item.label}
                    </a>
                </Link>
            ))}
        </nav>

        <div className="p-4 mt-auto border-t border-gray-50">
            <Link href="/">
                <button className="flex items-center gap-4 px-5 py-3.5 text-red-500 hover:bg-red-50 rounded-[16px] font-bold transition-colors w-full group">
                    <LogOut className="w-5 h-5 transition-transform group-hover:translate-x-1" />
                    تسجيل الخروج
                </button>
            </Link>
        </div>
      </aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col h-full min-w-0 overflow-hidden bg-[#F8FAFC]">
        
        {/* Header */}
        <header className="h-[80px] bg-white/90 backdrop-blur-xl border-b border-gray-100 px-6 md:px-8 flex justify-between items-center z-20 sticky top-0 flex-shrink-0">
            <div className="flex items-center gap-4">
                <Sheet open={isMobileOpen} onOpenChange={setIsMobileOpen}>
                    <SheetTrigger asChild className="lg:hidden">
                        <Button size="icon" variant="ghost" className="hover:bg-gray-100 rounded-xl">
                            <Menu className="w-6 h-6 text-gray-600" />
                        </Button>
                    </SheetTrigger>
                    <SheetContent side="right" className="w-[300px] p-0 border-l-0">
                        <div className="flex items-center justify-between p-6 border-b border-gray-50">
                             <div className="flex items-center gap-3">
                                <div className="w-10 h-10 bg-[#2EC4B6] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                                    ر
                                </div>
                                <div className="flex flex-col">
                                    <span className="text-xl font-bold text-[#2EC4B6]">رَفـــيــق</span>
                                    <span className="text-[10px] font-bold text-gray-400">بوابة الأخصائي</span>
                                </div>
                            </div>
                            <SheetClose asChild>
                                <Button size="icon" variant="ghost" className="rounded-full hover:bg-red-50 hover:text-red-500">
                                    <X className="w-5 h-5" />
                                </Button>
                            </SheetClose>
                        </div>
                        <nav className="p-4 space-y-1 overflow-y-auto h-[calc(100vh-100px)]">
                            {navItems.map((item) => (
                                <Link key={item.id} href={item.id}>
                                    <a onClick={() => setIsMobileOpen(false)} className={`flex items-center gap-4 px-5 py-4 rounded-xl transition-all ${
                                        isActive(item.id) 
                                        ? "bg-[#2EC4B6] text-white font-bold shadow-lg shadow-[#2EC4B6]/20" 
                                        : "text-gray-500 hover:bg-gray-50 font-bold"
                                    }`}>
                                        <item.icon className="w-5 h-5" />
                                        {item.label}
                                    </a>
                                </Link>
                            ))}
                             <Link href="/">
                                <a className="flex items-center gap-4 px-5 py-4 rounded-xl text-red-500 hover:bg-red-50 font-bold mt-4">
                                    <LogOut className="w-5 h-5" />
                                    تسجيل الخروج
                                </a>
                            </Link>
                        </nav>
                    </SheetContent>
                </Sheet>
                
                <h1 className="text-xl font-extrabold text-gray-800 hidden md:block tracking-tight">لوحة تحكم الأخصائي</h1>
            </div>

            <div className="flex items-center gap-4 md:gap-6">
                <Button size="icon" className="rounded-full w-11 h-11 bg-white text-gray-500 shadow-[0_2px_8px_rgba(0,0,0,0.05)] border border-gray-100 hover:bg-gray-50 hover:text-[#2EC4B6] transition-all relative group">
                    <Bell className="w-5 h-5 group-hover:animate-swing" />
                    <span className="absolute top-2.5 right-3 w-2 h-2 bg-red-500 rounded-full border border-white"></span>
                </Button>
                
                <div className="flex items-center gap-3 pl-2 pr-1 py-1 bg-white rounded-full border border-gray-100 shadow-sm cursor-pointer hover:shadow-md transition-all group">
                    <Avatar className="h-9 w-9 border-2 border-gray-50 group-hover:border-[#2EC4B6] transition-colors">
                        <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=doctor" />
                        <AvatarFallback>DR</AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-bold text-gray-700 hidden md:block ml-2 group-hover:text-[#2EC4B6] transition-colors">د. سارة الأحمد</span>
                </div>
            </div>
        </header>

        {/* Scrollable Content Area */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-4 md:p-8 scroll-smooth relative">
            <div className="max-w-7xl mx-auto min-h-full pb-10">
                {children}
            </div>
        </div>
      </div>
    </div>
  );
}