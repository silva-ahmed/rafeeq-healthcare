import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Check, CreditCard, Shield, Zap, Plus } from "lucide-react";
import RafeeqLayout from "@/components/rafeeq-layout";

export default function RafeeqPayments() {
  return (
    <RafeeqLayout>
       <div className="max-w-6xl mx-auto space-y-16 animate-in fade-in duration-700 pb-12">
            
            <div className="text-center space-y-6">
                <h1 className="text-4xl lg:text-5xl font-extrabold text-gray-900 tracking-tight">استثمر في صحة طفلك 💙</h1>
                <p className="text-xl text-gray-500 max-w-2xl mx-auto font-medium leading-relaxed">
                    اختر الباقة المناسبة لاحتياجاتك. جميع الخطط تشمل فترة تجريبية مجانية لمدة 7 أيام لضمان رضاك التام.
                </p>
            </div>

            {/* Plans Grid */}
            <div className="grid md:grid-cols-3 gap-8 items-start">
                
                {/* Basic Plan */}
                <Card className="rounded-[32px] border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#119698]/30 transition-all duration-300 relative bg-white group">
                    <CardHeader className="p-8 pb-6 text-center">
                        <CardTitle className="text-2xl font-black text-gray-800 mb-2">الأساسية</CardTitle>
                        <CardDescription className="text-base font-medium">للبداية والمتابعة البسيطة</CardDescription>
                        <div className="mt-6 flex items-baseline justify-center text-gray-900">
                            <span className="text-5xl font-black">99</span>
                            <span className="text-gray-500 mr-2 text-lg font-bold">ريال / شهرياً</span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8 pt-2">
                        <ul className="space-y-5 mb-8">
                            {[
                                "تمارين يومية أساسية",
                                "متابعة التقدم الأسبوعي",
                                "الوصول لمحتوى التوعية",
                                "دعم فني عبر البريد"
                            ].map((feat, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-[#119698]/10 group-hover:text-[#119698] transition-colors">
                                        <Check className="w-3.5 h-3.5" />
                                    </div>
                                    {feat}
                                </li>
                            ))}
                        </ul>
                        <Button variant="outline" className="w-full h-14 text-lg rounded-2xl border-2 hover:bg-gray-50 font-bold text-gray-600 hover:text-[#119698] hover:border-[#119698]">
                            اختر الباقة
                        </Button>
                    </CardContent>
                </Card>

                {/* Pro Plan - Featured */}
                <Card className="rounded-[32px] border-none shadow-2xl relative bg-gradient-to-br from-[#119698] to-[#0d7a7c] text-white transform md:-translate-y-6 z-10 overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                    <div className="absolute top-0 right-1/2 translate-x-1/2 bg-[#FF9F1C] text-white px-6 py-1.5 rounded-b-2xl text-sm font-bold shadow-lg z-20">
                        الأكثر طلباً
                    </div>
                    <CardHeader className="p-10 pb-6 text-center relative z-10">
                        <CardTitle className="text-3xl font-black mb-2">المتقدمة</CardTitle>
                        <CardDescription className="text-white/80 text-base font-medium">رعاية شاملة ومتابعة دقيقة</CardDescription>
                        <div className="mt-6 flex items-baseline justify-center">
                            <span className="text-6xl font-black">199</span>
                            <span className="text-white/80 mr-2 text-xl font-bold">ريال / شهرياً</span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-10 pt-2 relative z-10">
                        <ul className="space-y-5 mb-10">
                            {[
                                "كل مميزات الباقة الأساسية",
                                "استشارة شهرية مع أخصائي",
                                "محادثة غير محدودة مع المساعد الذكي",
                                "تقارير طبية مفصلة",
                                "تمارين فيديو عالية الجودة"
                            ].map((feat, i) => (
                                <li key={i} className="flex items-center gap-3 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-white" />
                                    </div>
                                    {feat}
                                </li>
                            ))}
                        </ul>
                        <Button className="w-full h-14 text-lg rounded-2xl bg-white text-[#119698] hover:bg-gray-50 font-black shadow-xl transition-transform hover:scale-105 active:scale-95">
                            ابدأ الفترة التجريبية
                        </Button>
                    </CardContent>
                </Card>

                {/* Family Plan */}
                <Card className="rounded-[32px] border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#119698]/30 transition-all duration-300 relative bg-white group">
                    <CardHeader className="p-8 pb-6 text-center">
                        <CardTitle className="text-2xl font-black text-gray-800 mb-2">العائلية</CardTitle>
                        <CardDescription className="text-base font-medium">للمراكز والمجموعات</CardDescription>
                        <div className="mt-6 flex items-baseline justify-center text-gray-900">
                            <span className="text-5xl font-black">499</span>
                            <span className="text-gray-500 mr-2 text-lg font-bold">ريال / شهرياً</span>
                        </div>
                    </CardHeader>
                    <CardContent className="p-8 pt-2">
                        <ul className="space-y-5 mb-8">
                            {[
                                "تغطية لـ 5 أطفال",
                                "لوحة تحكم للمشرفين",
                                "أولوية في حجز المواعيد",
                                "ورش عمل تدريبية للأهالي",
                                "دعم فني مخصص"
                            ].map((feat, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0 group-hover:bg-[#119698]/10 group-hover:text-[#119698] transition-colors">
                                        <Check className="w-3.5 h-3.5" />
                                    </div>
                                    {feat}
                                </li>
                            ))}
                        </ul>
                        <Button variant="outline" className="w-full h-14 text-lg rounded-2xl border-2 hover:bg-gray-50 font-bold text-gray-600 hover:text-[#119698] hover:border-[#119698]">
                            تواصل معنا
                        </Button>
                    </CardContent>
                </Card>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-[32px] p-10 border border-gray-100 shadow-lg">
                <h3 className="text-2xl font-extrabold text-gray-900 mb-8 flex items-center gap-3">
                    <div className="w-12 h-12 bg-[#119698]/10 rounded-xl flex items-center justify-center text-[#119698]">
                        <CreditCard className="w-6 h-6" />
                    </div>
                    طرق الدفع المحفوظة
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                    <div className="bg-gradient-to-br from-[#1A1F71] to-[#2b329b] p-6 rounded-[24px] shadow-lg text-white flex flex-col justify-between h-[180px] relative overflow-hidden group cursor-pointer transition-transform hover:scale-[1.02]">
                        <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                        <div className="flex justify-between items-start z-10">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/5/5e/Visa_Inc._logo.svg" alt="Visa" className="h-8 brightness-200" />
                            <Badge className="bg-white/20 hover:bg-white/30 text-white border-0">الافتراضي</Badge>
                        </div>
                        <div className="z-10">
                            <p className="text-2xl font-mono tracking-widest mb-2">•••• •••• •••• 4242</p>
                            <div className="flex justify-between text-sm opacity-80 font-medium">
                                <span>حامل البطاقة</span>
                                <span>ينتهي في</span>
                            </div>
                            <div className="flex justify-between font-bold">
                                <span>IBRAHIM MOHAMMED</span>
                                <span>12/25</span>
                            </div>
                        </div>
                    </div>

                    <button className="border-3 border-dashed border-gray-200 rounded-[24px] flex flex-col items-center justify-center gap-4 text-gray-400 hover:border-[#119698] hover:text-[#119698] hover:bg-[#119698]/5 transition-all h-[180px] group">
                        <div className="w-14 h-14 rounded-full bg-gray-50 group-hover:bg-white flex items-center justify-center transition-colors">
                            <Plus className="w-8 h-8" />
                        </div>
                        <span className="font-bold text-lg">إضافة بطاقة جديدة</span>
                    </button>
                </div>
                
                <div className="flex items-center gap-2 mt-8 text-sm font-bold text-gray-400 bg-gray-50 w-fit px-4 py-2 rounded-full mx-auto">
                    <Shield className="w-4 h-4" />
                    جميع المدفوعات مؤمنة ومشفرة بالكامل SSL 256-bit
                </div>
            </div>

       </div>
    </RafeeqLayout>
  );
}