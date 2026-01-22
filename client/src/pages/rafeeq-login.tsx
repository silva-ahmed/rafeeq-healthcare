import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, Check, ArrowRight, ShieldCheck, Stethoscope, User } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export default function RafeeqLogin() {
  const [userType, setUserType] = useState<"parent" | "specialist">("parent");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { login } = useAuth();
  const { toast } = useToast();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      await login(email, password);
      toast({
        title: "تم تسجيل الدخول بنجاح",
        description: "مرحباً بعودتك!",
      });
    } catch (error: any) {
      toast({
        title: "خطأ في تسجيل الدخول",
        description: error.message || "البريد الإلكتروني أو كلمة المرور غير صحيحة",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row relative overflow-hidden font-sans" dir="rtl">
      
      {/* Right Side - Form */}
      <div className="w-full lg:w-[45%] p-8 lg:p-20 flex flex-col justify-center relative z-10 bg-white">
         <div className="max-w-md mx-auto w-full space-y-8 animate-in fade-in slide-in-from-right-8 duration-700">
            
            <Link href="/">
                <div className="flex items-center gap-3 mb-4 cursor-pointer">
                    <div className="w-10 h-10 bg-[#119698] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        ر
                    </div>
                    <span className="text-2xl font-bold text-[#119698]">رَفـــيــق</span>
                </div>
            </Link>

            <div className="space-y-3">
                <h1 className="text-gray-900 text-4xl font-extrabold tracking-tight">مرحباً بعودتك 👋</h1>
                <p className="text-gray-500 text-lg font-medium">اختر نوع الحساب للمتابعة</p>
            </div>

            {/* User Type Toggle */}
            <div className="bg-gray-100 p-1.5 rounded-2xl flex relative">
                <div className={`absolute top-1.5 bottom-1.5 w-[calc(50%-6px)] bg-white rounded-xl shadow-sm transition-all duration-300 ease-spring ${userType === 'parent' ? 'right-1.5' : 'right-[calc(50%+3px)]'}`}></div>
                <button 
                    onClick={() => setUserType("parent")}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl relative z-10 transition-colors font-bold ${userType === 'parent' ? 'text-[#119698]' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <User className="w-5 h-5" />
                    ولي أمر
                </button>
                <button 
                    onClick={() => setUserType("specialist")}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl relative z-10 transition-colors font-bold ${userType === 'specialist' ? 'text-[#119698]' : 'text-gray-500 hover:text-gray-700'}`}
                >
                    <Stethoscope className="w-5 h-5" />
                    أخصائي
                </button>
            </div>

            <form className="space-y-6" onSubmit={handleLogin}>
                <div className="space-y-5">
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-gray-700 font-bold text-sm">الـبـريـد الإكـتـرونـي</Label>
                        <div className="relative group">
                            <Input 
                                id="email" 
                                type="email" 
                                placeholder="name@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                data-testid="input-email"
                                className="h-14 rounded-xl border-2 border-gray-100 bg-gray-50/50 text-right text-lg px-12 transition-all group-hover:border-[#119698]/30 focus:border-[#119698] focus:bg-white focus:ring-4 focus:ring-[#119698]/10 placeholder:text-gray-400"
                            />
                            <Mail className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-hover:text-[#119698] transition-colors" />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center">
                            <Label htmlFor="password" className="text-gray-700 font-bold text-sm">كـلـمـة الـسـر</Label>
                            <Link href="/forgot-password">
                                <a className="text-[#119698] text-sm font-bold hover:underline">نسيت كلمة السر؟</a>
                            </Link>
                        </div>
                        <div className="relative group">
                            <Input 
                                id="password" 
                                type="password" 
                                placeholder="••••••••"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                data-testid="input-password"
                                className="h-14 rounded-xl border-2 border-gray-100 bg-gray-50/50 text-right text-lg px-12 transition-all group-hover:border-[#119698]/30 focus:border-[#119698] focus:bg-white focus:ring-4 focus:ring-[#119698]/10 placeholder:text-gray-400"
                            />
                            <Lock className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5 group-hover:text-[#119698] transition-colors" />
                        </div>
                    </div>
                </div>

                <Button 
                    type="submit"
                    disabled={isLoading}
                    data-testid="button-login"
                    className={`w-full h-14 text-white text-lg font-bold rounded-xl shadow-xl mt-4 transition-all hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed ${userType === 'specialist' ? 'bg-[#2EC4B6] hover:bg-[#25a094] shadow-[#2EC4B6]/20' : 'bg-[#119698] hover:bg-[#0d7a7c] shadow-[#119698]/20'}`}
                >
                    {isLoading ? "جاري تسجيل الدخول..." : `تسجيل الدخول كـ ${userType === 'parent' ? 'ولي أمر' : 'أخصائي'}`}
                    {!isLoading && <ArrowRight className="w-5 h-5 mr-2" />}
                </Button>

                <div className="relative py-4">
                    <div className="absolute inset-0 flex items-center">
                        <span className="w-full border-t border-gray-100"></span>
                    </div>
                    <div className="relative flex justify-center text-xs uppercase">
                        <span className="bg-white px-4 text-gray-400 font-medium">أو سجل عن طريق</span>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <Button type="button" variant="outline" className="h-14 rounded-xl border-2 border-gray-100 hover:border-gray-200 hover:bg-gray-50 gap-3 text-gray-700 font-bold text-base transition-all">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" className="w-5 h-5" alt="Google" />
                        جوجل
                    </Button>
                    <Button type="button" variant="outline" className="h-14 rounded-xl border-2 border-gray-100 hover:border-gray-200 hover:bg-gray-50 gap-3 text-gray-700 font-bold text-base transition-all">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" className="w-5 h-5" alt="Facebook" />
                        فيسبوك
                    </Button>
                </div>
                
                <p className="text-center text-gray-500 mt-8 font-medium">
                    ليس لديك حساب؟ <Link href="/signup-rafeeq"><a className={`font-bold hover:underline ${userType === 'specialist' ? 'text-[#2EC4B6]' : 'text-[#119698]'}`}>أنشئ حساب جديد مجاناً</a></Link>
                </p>
            </form>
         </div>
      </div>

      {/* Left Side - Hero Image */}
      <div className={`hidden lg:block lg:w-[55%] relative overflow-hidden transition-colors duration-500 ${userType === 'specialist' ? 'bg-[#2EC4B6]' : 'bg-[#119698]'}`}>
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
         <div className={`absolute inset-0 bg-gradient-to-br transition-colors duration-500 ${userType === 'specialist' ? 'from-[#2EC4B6] to-[#25a094]' : 'from-[#119698] to-[#0a6668]'}`}></div>
         
         {/* Abstract Shapes */}
         <div className="absolute top-[-20%] right-[-10%] w-[40vw] h-[40vw] rounded-full bg-white/5 blur-3xl"></div>
         <div className="absolute bottom-[-10%] left-[-10%] w-[30vw] h-[30vw] rounded-full bg-white/5 blur-3xl"></div>

         <div className="relative z-10 h-full flex flex-col justify-center p-20 text-white">
             <div className="space-y-10 max-w-xl animate-in fade-in slide-in-from-left-8 duration-500" key={userType}>
                 <div className="w-16 h-16 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/20 mb-8">
                    {userType === 'specialist' ? <Stethoscope className="w-8 h-8 text-white" /> : <ShieldCheck className="w-8 h-8 text-white" />}
                 </div>
                 
                 <h2 className="text-5xl font-extrabold leading-[1.3] tracking-tight">
                     {userType === 'specialist' ? 'تمكين الأخصائيين،' : 'صحة طفلك'} <br/> 
                     {userType === 'specialist' ? 'لرعاية أفضل.' : 'في أيدي أمينة.'}
                 </h2>
                 <p className="text-white/80 text-xl leading-relaxed font-medium">
                     {userType === 'specialist' 
                        ? 'انضم لمنصة رفيق للأخصائيين وأدر مرضاك ومواعيدك بكفاءة عالية مع أدواتنا المتقدمة.'
                        : 'انضم إلى مجتمع رفيق واستفد من أحدث التقنيات في متابعة وعلاج الشلل الدماغي للأطفال.'
                     }
                 </p>
                 
                 <div className="space-y-5 pt-8">
                     {[
                         userType === 'specialist' ? "إدارة ملفات المرضى" : "خطط علاجية معتمدة عالمياً",
                         userType === 'specialist' ? "جدولة المواعيد الذكية" : "تواصل مباشر مع الأخصائيين",
                         userType === 'specialist' ? "إصدار تقارير طبية فورية" : "تقارير دورية عن تقدم الحالة"
                     ].map((item, i) => (
                         <div key={i} className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                             <div className="w-8 h-8 rounded-full bg-[#FF9F1C] flex items-center justify-center text-white shrink-0 shadow-lg">
                                 <Check className="w-5 h-5" />
                             </div>
                             <span className="font-bold text-lg">{item}</span>
                         </div>
                     ))}
                 </div>
             </div>
         </div>
      </div>

    </div>
  );
}