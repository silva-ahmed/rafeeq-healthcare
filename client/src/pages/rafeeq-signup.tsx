import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Mail, Lock, User, Phone, Calendar, ArrowRight, ArrowLeft, Stethoscope, Briefcase, FileText } from "lucide-react";
import { Link } from "wouter";
import { useState } from "react";
import { useAuth } from "@/lib/auth";
import { useToast } from "@/hooks/use-toast";

export default function RafeeqSignup() {
  const [userType, setUserType] = useState<"parent" | "specialist">("parent");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [specialistType, setSpecialistType] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const { register } = useAuth();
  const { toast } = useToast();

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      toast({
        title: "خطأ في كلمة المرور",
        description: "كلمة المرور غير متطابقة",
        variant: "destructive",
      });
      return;
    }

    setIsLoading(true);

    try {
      const data: any = {
        email,
        password,
        fullName,
        phone,
        userType,
      };

      if (userType === "specialist") {
        data.specialistData = {
          specialistType,
        };
      }

      await register(data);
      toast({
        title: "تم إنشاء الحساب بنجاح",
        description: "مرحباً بك في رفيق!",
      });
    } catch (error: any) {
      toast({
        title: "خطأ في إنشاء الحساب",
        description: error.message || "حدث خطأ أثناء إنشاء الحساب",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col lg:flex-row relative overflow-hidden font-sans" dir="rtl">
      
      {/* Right Side - Form */}
      <div className="w-full lg:w-1/2 p-8 lg:p-12 flex flex-col justify-center relative z-10 bg-white overflow-y-auto">
         <div className="max-w-md mx-auto w-full space-y-6 animate-in fade-in slide-in-from-right-8 duration-700 py-6">
            
            <div className="flex items-center justify-between">
                <Link href="/">
                    <div className="flex items-center gap-3 cursor-pointer group">
                        <div className="w-10 h-10 bg-[#119698] rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg group-hover:scale-105 transition-transform">
                            ر
                        </div>
                        <span className="text-2xl font-bold text-[#119698]">رَفـــيــق</span>
                    </div>
                </Link>
                <Link href="/login-rafeeq">
                    <Button variant="ghost" className="text-gray-500 hover:text-[#119698]">
                        تسجيل الدخول
                        <ArrowLeft className="w-4 h-4 mr-2" />
                    </Button>
                </Link>
            </div>

            <div className="space-y-2">
                <h1 className="text-gray-900 text-3xl font-extrabold tracking-tight">إنشاء حساب جديد 🚀</h1>
                <p className="text-gray-500 text-lg font-medium">ابدأ رحلتك مع رفيق اليوم</p>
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

            <form className="space-y-5" onSubmit={handleSignup}>
                <div className="space-y-2">
                    <Label htmlFor="fullName" className="text-gray-700 font-bold text-sm">الاسم الكامل</Label>
                    <div className="relative">
                        <Input 
                            id="fullName" 
                            placeholder="محمد أحمد" 
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            required
                            data-testid="input-fullname"
                            className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 focus:border-[#119698] focus:ring-[#119698]/10" 
                        />
                        <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="email" className="text-gray-700 font-bold text-sm">البريد الإلكتروني</Label>
                    <div className="relative">
                        <Input 
                            id="email" 
                            type="email" 
                            placeholder="name@example.com" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required
                            data-testid="input-email"
                            className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 focus:border-[#119698] focus:ring-[#119698]/10" 
                        />
                        <Mail className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="phone" className="text-gray-700 font-bold text-sm">رقم الجوال</Label>
                    <div className="relative">
                        <Input 
                            id="phone" 
                            type="tel" 
                            placeholder="05xxxxxxxx" 
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            required
                            data-testid="input-phone"
                            className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 focus:border-[#119698] focus:ring-[#119698]/10 text-right" 
                            dir="ltr" 
                        />
                        <Phone className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="password" className="text-gray-700 font-bold text-sm">كلمة المرور</Label>
                    <div className="relative">
                        <Input 
                            id="password" 
                            type="password" 
                            placeholder="••••••••" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required
                            data-testid="input-password"
                            className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 focus:border-[#119698] focus:ring-[#119698]/10" 
                        />
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                </div>

                <div className="space-y-2">
                    <Label htmlFor="confirmPassword" className="text-gray-700 font-bold text-sm">تأكيد كلمة المرور</Label>
                    <div className="relative">
                        <Input 
                            id="confirmPassword" 
                            type="password" 
                            placeholder="••••••••" 
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            required
                            data-testid="input-confirmpassword"
                            className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 focus:border-[#119698] focus:ring-[#119698]/10" 
                        />
                        <Lock className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                    </div>
                </div>

                {userType === 'parent' ? (
                    <div className="space-y-2 pt-2 animate-in slide-in-from-top-4 duration-300">
                        <Label className="text-gray-900 font-bold text-base block mb-2">بيانات الطفل (اختياري)</Label>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="relative">
                                <Input placeholder="اسم الطفل" className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10" />
                                <User className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>
                            <div className="relative">
                                <Input type="date" className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10 text-gray-500" />
                                <Calendar className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>
                        </div>
                    </div>
                ) : (
                    <div className="space-y-2 pt-2 animate-in slide-in-from-top-4 duration-300">
                        <Label className="text-gray-900 font-bold text-base block mb-2">البيانات المهنية</Label>
                        <div className="space-y-2">
                            <div className="relative">
                                <Input 
                                    placeholder="التخصص (مثال: علاج طبيعي)" 
                                    value={specialistType}
                                    onChange={(e) => setSpecialistType(e.target.value)}
                                    required={userType === "specialist"}
                                    className="h-12 rounded-xl bg-gray-50 border-gray-100 pr-10" 
                                />
                                <Briefcase className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                            </div>
                        </div>
                    </div>
                )}

                <div className="flex items-start gap-3 pt-2">
                    <input type="checkbox" id="terms" className="mt-1 w-4 h-4 text-[#119698] border-gray-300 rounded focus:ring-[#119698]" />
                    <label htmlFor="terms" className="text-sm text-gray-500 leading-relaxed">
                        بإنشاء حساب، أنت توافق على <a href="#" className="text-[#119698] font-bold hover:underline">شروط الاستخدام</a> و <a href="#" className="text-[#119698] font-bold hover:underline">سياسة الخصوصية</a>
                    </label>
                </div>

                <Button 
                    type="submit"
                    disabled={isLoading}
                    data-testid="button-signup"
                    className={`w-full h-14 text-white text-lg font-bold rounded-xl shadow-lg mt-2 transition-all hover:-translate-y-1 disabled:opacity-50 disabled:cursor-not-allowed ${userType === 'specialist' ? 'bg-[#2EC4B6] hover:bg-[#25a094] shadow-[#2EC4B6]/20' : 'bg-[#119698] hover:bg-[#0d7a7c] shadow-[#119698]/20'}`}
                >
                    {isLoading ? "جاري التسجيل..." : (userType === 'parent' ? 'إنشاء حساب ولي أمر' : 'إنشاء حساب أخصائي')}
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
                    <Button variant="outline" type="button" className="h-12 rounded-xl border-gray-200 hover:bg-gray-50 gap-2 font-bold text-gray-600">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/google/google-original.svg" className="w-5 h-5" alt="Google" />
                        جوجل
                    </Button>
                    <Button variant="outline" type="button" className="h-12 rounded-xl border-gray-200 hover:bg-gray-50 gap-2 font-bold text-gray-600">
                        <img src="https://cdn.jsdelivr.net/gh/devicons/devicon/icons/facebook/facebook-original.svg" className="w-5 h-5" alt="Facebook" />
                        فيسبوك
                    </Button>
                </div>
            </form>
         </div>
      </div>

      {/* Left Side - Image */}
      <div className={`hidden lg:block lg:w-1/2 relative overflow-hidden transition-colors duration-500 ${userType === 'specialist' ? 'bg-[#2EC4B6]' : 'bg-[#F0FDFA]'}`}>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-20 mix-blend-multiply"></div>
        
        {userType === 'parent' ? (
            <div className="absolute inset-0 flex items-center justify-center p-20 animate-in fade-in duration-500">
                <div className="relative w-full max-w-lg aspect-square">
                    <div className="absolute inset-0 bg-[#119698] rounded-full opacity-10 blur-3xl animate-pulse"></div>
                    <img 
                        src="https://img.freepik.com/free-vector/happy-freelancer-with-computer-home-young-man-sitting-armchair-using-laptop-chatting-online-smiling-vector-illustration-distance-work-online-learning-freelance_74855-8401.jpg?t=st=1740685000~exp=1740688600~hmac=123" 
                        alt="Signup Illustration" 
                        className="relative z-10 w-full h-full object-contain drop-shadow-2xl mix-blend-multiply" 
                    />
                </div>
                <div className="absolute bottom-10 left-0 w-full text-center p-8">
                    <h3 className="text-2xl font-bold text-[#119698] mb-2">مجتمع داعم ومتكامل</h3>
                    <p className="text-gray-500 max-w-md mx-auto">انضم لأكثر من 5000 عائلة تشاركك نفس الرحلة والاهتمامات</p>
                </div>
            </div>
        ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center p-20 text-white animate-in fade-in duration-500">
                 <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center border border-white/30 mb-8">
                    <Stethoscope className="w-10 h-10 text-white" />
                 </div>
                 <h2 className="text-4xl font-extrabold mb-4 text-center">أهلاً بك في فريق رفيق</h2>
                 <p className="text-xl text-white/90 text-center max-w-md leading-relaxed">
                    منصتك المتكاملة لإدارة عيادتك، متابعة مرضاك، وتقديم رعاية صحية استثنائية عن بعد.
                 </p>
                 <div className="grid grid-cols-2 gap-4 mt-10 w-full max-w-md">
                     <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20 text-center">
                         <span className="block text-2xl font-bold mb-1">+500</span>
                         <span className="text-sm opacity-80">مريض نشط</span>
                     </div>
                     <div className="bg-white/10 p-4 rounded-xl backdrop-blur-sm border border-white/20 text-center">
                         <span className="block text-2xl font-bold mb-1">24/7</span>
                         <span className="text-sm opacity-80">دعم فني</span>
                     </div>
                 </div>
            </div>
        )}
      </div>

    </div>
  );
}