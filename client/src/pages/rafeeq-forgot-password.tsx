import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

export default function RafeeqForgotPassword() {
  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center relative overflow-hidden font-sans p-4" dir="rtl">
      
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
         <div className="absolute top-[-10%] right-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#119698]/5 blur-3xl"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[40vw] h-[40vw] rounded-full bg-[#FF9F1C]/5 blur-3xl"></div>
      </div>

      <div className="w-full max-w-md bg-white rounded-[32px] shadow-2xl p-8 md:p-12 relative z-10 text-center animate-in fade-in zoom-in-95 duration-500">
        
        <div className="w-20 h-20 bg-[#119698]/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <ShieldCheck className="w-10 h-10 text-[#119698]" />
        </div>

        <h1 className="text-2xl font-black text-gray-900 mb-2">نسيت كلمة المرور؟ 🔒</h1>
        <p className="text-gray-500 font-medium mb-8 leading-relaxed">
            لا تقلق، أدخل بريدك الإلكتروني المسجل وسنرسل لك تعليمات استعادة كلمة المرور.
        </p>

        <form className="space-y-6 text-right">
            <div className="space-y-2">
                <label htmlFor="email" className="text-gray-700 font-bold text-sm mr-1">البريد الإلكتروني</label>
                <div className="relative group">
                    <Input 
                        id="email" 
                        type="email" 
                        placeholder="name@example.com"
                        className="h-14 rounded-2xl bg-gray-50 border-2 border-gray-100 pr-12 text-lg focus:border-[#119698] focus:bg-white transition-all"
                    />
                    <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-focus-within:text-[#119698]" />
                </div>
            </div>

            <Button className="w-full h-14 bg-[#119698] hover:bg-[#0d7a7c] text-white text-lg font-bold rounded-2xl shadow-lg shadow-[#119698]/20 transition-all hover:-translate-y-1">
                إرسال رابط الاستعادة
            </Button>
        </form>

        <div className="mt-8 pt-6 border-t border-gray-100">
            <Link href="/login-rafeeq">
                <a className="inline-flex items-center text-gray-500 font-bold hover:text-[#119698] transition-colors">
                    <ArrowLeft className="w-4 h-4 ml-2" />
                    العودة لتسجيل الدخول
                </a>
            </Link>
        </div>

      </div>
    </div>
  );
}