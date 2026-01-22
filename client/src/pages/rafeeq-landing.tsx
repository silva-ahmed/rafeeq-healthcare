import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Play, ShieldCheck, Star, Users, Award, Heart, Check, ArrowRight, MessageSquare, Clock, MapPin, Phone, Mail, Instagram, Twitter, Linkedin } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import heroImage from "@/assets/rafeeq-hero.png";
import doctorMale from "@/assets/rafeeq-doctor-male.png";
import doctorFemale from "@/assets/rafeeq-doctor.png";

export default function RafeeqLanding() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white to-gray-50/50 font-sans text-right" dir="rtl">
      
      {/* Decorative Blobs */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[10%] -right-[10%] w-[500px] h-[500px] rounded-full bg-[#119698]/5 blur-[100px] animate-pulse"></div>
          <div className="absolute bottom-[20%] -left-[10%] w-[600px] h-[600px] rounded-full bg-[#FF9F1C]/5 blur-[120px] animate-pulse delay-1000"></div>
          <div className="absolute top-[40%] left-[20%] w-[300px] h-[300px] rounded-full bg-blue-500/5 blur-[80px] animate-pulse delay-700"></div>
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 transition-all duration-300 bg-white/80 backdrop-blur-lg border-b border-gray-100">
        <div className="container mx-auto px-6 h-20 flex items-center justify-between">
            <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-[#119698] rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-[#119698]/20">
                    ر
                </div>
                <span className="text-2xl font-bold text-[#119698] tracking-tight">رَفـــيــق</span>
            </div>
            
            <div className="hidden md:flex items-center gap-10">
                {["الرئيسية", "المميزات", "الأخصائيين", "الأسعار", "تواصل معنا"].map((item) => (
                    <a key={item} href={`#${item}`} className="text-gray-600 hover:text-[#119698] font-medium transition-colors text-base">
                        {item}
                    </a>
                ))}
            </div>

            <div className="flex gap-4">
                <Link href="/login-rafeeq">
                    <Button variant="ghost" className="text-gray-600 hover:text-[#119698] hover:bg-[#119698]/5 font-bold text-base px-6">
                        تسجيل الدخول
                    </Button>
                </Link>
                <Link href="/signup-rafeeq">
                    <Button className="bg-[#119698] hover:bg-[#0d7a7c] text-white rounded-xl px-8 h-11 text-base font-bold shadow-lg shadow-[#119698]/20 transition-transform hover:scale-105">
                        حساب جديد
                    </Button>
                </Link>
            </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="الرئيسية" className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
            <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
                
                {/* Text Content */}
                <div className="lg:w-1/2 space-y-8 text-center lg:text-right">
                    <div className="inline-flex items-center gap-2 bg-[#119698]/5 text-[#119698] px-4 py-2 rounded-full font-bold text-sm border border-[#119698]/10 animate-in fade-in slide-in-from-bottom-4 duration-700">
                        <Star className="w-4 h-4 fill-current" />
                        المنصة الأولى لدعم أطفال الشلل الدماغي
                    </div>
                    
                    <h1 className="text-5xl lg:text-7xl font-extrabold text-gray-900 leading-[1.2] tracking-tight animate-in fade-in slide-in-from-bottom-5 duration-700 delay-100">
                        رعاية متكاملة <br/> 
                        <span className="text-[#119698] relative">
                            لأبطالنا الصغار
                            <svg className="absolute -bottom-2 left-0 w-full h-3 text-[#FF9F1C]/30 -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                                <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                            </svg>
                        </span>
                    </h1>
                    
                    <p className="text-xl text-gray-500 leading-relaxed max-w-xl mx-auto lg:mx-0 font-medium animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
                        نرافقك في رحلة علاج طفلك خطوة بخطوة. نوفر لك نخبة من الأخصائيين، خطط علاجية مخصصة، ومجتمع داعم لضمان أفضل مستقبل لطفلك.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 pt-6 justify-center lg:justify-start animate-in fade-in slide-in-from-bottom-7 duration-700 delay-300">
                        <Link href="/login-rafeeq">
                            <Button className="h-14 px-10 text-lg bg-[#119698] hover:bg-[#0d7a7c] text-white rounded-2xl shadow-xl shadow-[#119698]/30 font-bold transition-all hover:-translate-y-1">
                                إبدأ رحلة العلاج مجاناً
                            </Button>
                        </Link>
                        <Button variant="outline" className="h-14 px-8 text-lg rounded-2xl border-2 border-gray-200 hover:border-[#119698] hover:text-[#119698] hover:bg-white font-bold gap-3 transition-all">
                            <Play className="w-5 h-5 fill-current" />
                            شاهد الفيديو التعريفي
                        </Button>
                    </div>

                    <div className="flex items-center justify-center lg:justify-start gap-6 pt-10 border-t border-gray-100 animate-in fade-in slide-in-from-bottom-8 duration-700 delay-400">
                        <div className="flex -space-x-4 space-x-reverse">
                            {[1,2,3,4].map(i => (
                                <div key={i} className="w-12 h-12 rounded-full border-4 border-white shadow-md overflow-hidden bg-gray-100">
                                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i * 123}`} className="w-full h-full" alt="User" />
                                </div>
                            ))}
                            <div className="w-12 h-12 rounded-full border-4 border-white shadow-md bg-gray-50 flex items-center justify-center text-xs font-bold text-gray-600">
                                +2k
                            </div>
                        </div>
                        <div>
                            <div className="flex items-center gap-1 mb-1">
                                <Star className="w-4 h-4 text-[#FF9F1C] fill-current" />
                                <Star className="w-4 h-4 text-[#FF9F1C] fill-current" />
                                <Star className="w-4 h-4 text-[#FF9F1C] fill-current" />
                                <Star className="w-4 h-4 text-[#FF9F1C] fill-current" />
                                <Star className="w-4 h-4 text-[#FF9F1C] fill-current" />
                            </div>
                            <p className="text-sm font-bold text-gray-600">عائلات تثق بنا</p>
                        </div>
                    </div>
                </div>

                {/* Hero Image */}
                <div className="lg:w-1/2 relative animate-in fade-in slide-in-from-right-8 duration-1000 delay-200">
                    <div className="absolute inset-0 bg-gradient-to-tr from-[#119698]/20 to-transparent blur-[100px] rounded-full scale-75"></div>
                    <div className="relative rounded-[40px] overflow-hidden shadow-2xl border-[8px] border-white/50 backdrop-blur-sm group">
                        <img 
                            src={heroImage} 
                            alt="Physiotherapy" 
                            className="w-full h-auto object-cover transform group-hover:scale-105 transition-transform duration-1000 ease-out"
                        />
                        
                        {/* Floating Cards */}
                        <div className="absolute top-10 left-[-20px] bg-white p-4 rounded-2xl shadow-xl shadow-black/5 border border-gray-100 flex items-center gap-3 animate-bounce duration-[3000ms]">
                            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
                                <ShieldCheck className="w-5 h-5" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">برامج معتمدة</p>
                                <p className="text-xs text-gray-500">طبية وعلاجية</p>
                            </div>
                        </div>

                        <div className="absolute bottom-10 right-[-20px] bg-white p-4 rounded-2xl shadow-xl shadow-black/5 border border-gray-100 flex items-center gap-3 animate-bounce duration-[4000ms]">
                            <div className="w-10 h-10 bg-[#FF9F1C]/10 rounded-full flex items-center justify-center text-[#FF9F1C]">
                                <Star className="w-5 h-5 fill-current" />
                            </div>
                            <div>
                                <p className="font-bold text-gray-900 text-sm">أخصائيين متميزين</p>
                                <p className="text-xs text-gray-500">تقييم 4.9/5</p>
                            </div>
                        </div>
                    </div>
                </div>

            </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="المميزات" className="py-24 bg-white relative">
        <div className="container mx-auto px-6">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-[#119698] font-bold tracking-wide uppercase bg-[#119698]/5 px-4 py-1.5 rounded-full text-sm">لماذا رفيق؟</span>
                <h2 className="text-4xl font-extrabold text-gray-900">كل ما يحتاجه طفلك في مكان واحد</h2>
                <p className="text-xl text-gray-500">نقدم مجموعة متكاملة من الخدمات المصممة خصيصاً لدعم وتطوير قدرات أطفال الشلل الدماغي.</p>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[
                    { title: "خطط علاجية مخصصة", icon: ShieldCheck, desc: "برامج تمارين مصممة خصيصاً لحالة كل طفل بناءً على التشخيص الطبي." },
                    { title: "استشارات عن بعد", icon: MessageSquare, desc: "تواصل مباشر مع أفضل الأخصائيين عبر الفيديو والرسائل النصية." },
                    { title: "مجتمع داعم", icon: Users, desc: "تبادل الخبرات والدعم المعنوي مع عائلات تمر بنفس التجربة." },
                    { title: "متابعة التقدم", icon: Award, desc: "تقارير دورية ورسوم بيانية توضح تطور حالة الطفل وتحسنه." },
                    { title: "مكتبة تعليمية", icon: Play, desc: "محتوى مرئي ومقروء لتوعية الأهل بأفضل طرق الرعاية المنزلية." },
                    { title: "رعاية شاملة", icon: Heart, desc: "نهج متكامل يغطي الجوانب الجسدية، النفسية، والاجتماعية." },
                ].map((feature, i) => (
                    <Card key={i} className="group hover:shadow-xl hover:-translate-y-2 transition-all duration-300 border-gray-100 rounded-[32px] overflow-hidden bg-gray-50/50 hover:bg-white">
                        <CardContent className="p-8">
                            <div className="w-16 h-16 bg-white rounded-2xl shadow-sm flex items-center justify-center text-[#119698] mb-6 group-hover:bg-[#119698] group-hover:text-white transition-colors border border-gray-100">
                                <feature.icon className="w-8 h-8" />
                            </div>
                            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
                            <p className="text-gray-500 leading-relaxed font-medium">
                                {feature.desc}
                            </p>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
      </section>

      {/* Specialists Section */}
      <section id="الأخصائيين" className="py-24 bg-[#F8FAFC]">
        <div className="container mx-auto px-6">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
                <div className="max-w-2xl space-y-4">
                    <span className="text-[#119698] font-bold tracking-wide uppercase bg-[#119698]/5 px-4 py-1.5 rounded-full text-sm">فريقنا الطبي</span>
                    <h2 className="text-4xl font-extrabold text-gray-900">نخبة من الأخصائيين المعتمدين</h2>
                    <p className="text-xl text-gray-500">فريق طبي متكامل يضم استشاريين في العلاج الطبيعي، الوظيفي، والتخاطب.</p>
                </div>
                <Link href="/login-rafeeq">
                    <Button variant="outline" className="h-12 px-6 rounded-xl border-gray-200 hover:border-[#119698] hover:text-[#119698] font-bold text-base gap-2">
                        عرض جميع الأخصائيين
                        <ArrowRight className="w-4 h-4" />
                    </Button>
                </Link>
            </div>

            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { name: "د. سارة الأحمد", role: "علاج طبيعي أطفال", image: doctorFemale },
                    { name: "د. محمد علي", role: "علاج وظيفي", image: doctorMale },
                    { name: "د. ليلى خالد", role: "تخاطب ونطق", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=laila" },
                    { name: "د. عمر يوسف", role: "مخ وأعصاب", image: "https://api.dicebear.com/7.x/avataaars/svg?seed=omar" },
                ].map((doc, i) => (
                    <div key={i} className="bg-white rounded-[24px] p-6 shadow-sm hover:shadow-lg transition-all text-center border border-gray-100 group">
                        <div className="w-32 h-32 mx-auto mb-6 rounded-full p-1 border-2 border-dashed border-gray-200 group-hover:border-[#119698] transition-colors relative">
                            <Avatar className="w-full h-full border-2 border-white shadow-sm">
                                <AvatarImage src={doc.image} className="object-cover" />
                                <AvatarFallback>DR</AvatarFallback>
                            </Avatar>
                            <div className="absolute bottom-0 right-2 w-6 h-6 bg-green-500 border-2 border-white rounded-full"></div>
                        </div>
                        <h3 className="text-lg font-bold text-gray-900 mb-1">{doc.name}</h3>
                        <p className="text-[#119698] font-medium text-sm mb-4">{doc.role}</p>
                        <div className="flex justify-center gap-1 mb-6">
                            {[1,2,3,4,5].map(star => (
                                <Star key={star} className="w-4 h-4 text-yellow-400 fill-current" />
                            ))}
                        </div>
                        <Button className="w-full rounded-xl bg-gray-50 text-gray-700 hover:bg-[#119698] hover:text-white font-bold transition-colors">
                            حجز موعد
                        </Button>
                    </div>
                ))}
            </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="الأسعار" className="py-24 bg-white relative overflow-hidden">
        {/* Background Decor */}
        <div className="absolute top-0 right-0 w-full h-full opacity-50 pointer-events-none">
            <div className="absolute top-[20%] right-[-5%] w-[400px] h-[400px] bg-[#119698]/5 rounded-full blur-[80px]"></div>
            <div className="absolute bottom-[10%] left-[-5%] w-[400px] h-[400px] bg-[#FF9F1C]/5 rounded-full blur-[80px]"></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
                <span className="text-[#119698] font-bold tracking-wide uppercase bg-[#119698]/5 px-4 py-1.5 rounded-full text-sm">باقات الاشتراك</span>
                <h2 className="text-4xl font-extrabold text-gray-900">استثمار ذكي في صحة طفلك</h2>
                <p className="text-xl text-gray-500">اختر الباقة المناسبة لاحتياجاتك. جميع الخطط تشمل فترة تجريبية مجانية لمدة 7 أيام.</p>
            </div>

            <div className="grid lg:grid-cols-3 gap-8 items-center max-w-6xl mx-auto">
                {/* Basic Plan */}
                <Card className="rounded-[32px] border border-gray-200 shadow-none hover:shadow-xl transition-all duration-300 relative bg-white">
                    <CardContent className="p-8">
                        <h3 className="text-2xl font-black text-gray-800 mb-2">الأساسية</h3>
                        <p className="text-gray-500 font-medium mb-6">للبداية والمتابعة البسيطة</p>
                        <div className="flex items-baseline mb-8">
                            <span className="text-5xl font-black text-gray-900">99</span>
                            <span className="text-gray-500 mr-2 text-lg font-bold">ريال / شهرياً</span>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {["تمارين يومية أساسية", "متابعة التقدم الأسبوعي", "الوصول لمحتوى التوعية", "دعم فني عبر البريد"].map((feat, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5" />
                                    </div>
                                    {feat}
                                </li>
                            ))}
                        </ul>
                        <Button variant="outline" className="w-full h-14 text-lg rounded-2xl border-2 hover:bg-gray-50 font-bold text-gray-600">
                            اختر الباقة
                        </Button>
                    </CardContent>
                </Card>

                {/* Pro Plan */}
                <Card className="rounded-[32px] border-none shadow-2xl relative bg-gradient-to-br from-[#119698] to-[#0d7a7c] text-white transform lg:-translate-y-4 z-10 overflow-hidden">
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10 mix-blend-overlay"></div>
                    <div className="absolute top-0 right-1/2 translate-x-1/2 bg-[#FF9F1C] text-white px-6 py-1.5 rounded-b-2xl text-sm font-bold shadow-lg z-20">
                        الأكثر طلباً
                    </div>
                    <CardContent className="p-10 relative z-10">
                        <h3 className="text-3xl font-black mb-2">المتقدمة</h3>
                        <p className="text-white/80 font-medium mb-6">رعاية شاملة ومتابعة دقيقة</p>
                        <div className="flex items-baseline mb-8">
                            <span className="text-6xl font-black">199</span>
                            <span className="text-white/80 mr-2 text-xl font-bold">ريال / شهرياً</span>
                        </div>
                        <ul className="space-y-4 mb-10">
                            {["كل مميزات الباقة الأساسية", "استشارة شهرية مع أخصائي", "محادثة مع المساعد الذكي", "تقارير طبية مفصلة", "تمارين فيديو عالية الجودة"].map((feat, i) => (
                                <li key={i} className="flex items-center gap-3 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5 text-white" />
                                    </div>
                                    {feat}
                                </li>
                            ))}
                        </ul>
                        <Button className="w-full h-14 text-lg rounded-2xl bg-white text-[#119698] hover:bg-gray-50 font-black shadow-xl">
                            ابدأ الفترة التجريبية
                        </Button>
                    </CardContent>
                </Card>

                {/* Family Plan */}
                <Card className="rounded-[32px] border border-gray-200 shadow-none hover:shadow-xl transition-all duration-300 relative bg-white">
                    <CardContent className="p-8">
                        <h3 className="text-2xl font-black text-gray-800 mb-2">العائلية</h3>
                        <p className="text-gray-500 font-medium mb-6">للمراكز والمجموعات</p>
                        <div className="flex items-baseline mb-8">
                            <span className="text-5xl font-black text-gray-900">499</span>
                            <span className="text-gray-500 mr-2 text-lg font-bold">ريال / شهرياً</span>
                        </div>
                        <ul className="space-y-4 mb-8">
                            {["تغطية لـ 5 أطفال", "لوحة تحكم للمشرفين", "أولوية في حجز المواعيد", "ورش عمل تدريبية للأهالي"].map((feat, i) => (
                                <li key={i} className="flex items-center gap-3 text-gray-600 font-medium">
                                    <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center shrink-0">
                                        <Check className="w-3.5 h-3.5" />
                                    </div>
                                    {feat}
                                </li>
                            ))}
                        </ul>
                        <Button variant="outline" className="w-full h-14 text-lg rounded-2xl border-2 hover:bg-gray-50 font-bold text-gray-600">
                            تواصل معنا
                        </Button>
                    </CardContent>
                </Card>
            </div>
        </div>
      </section>

      {/* Contact & Footer Section */}
      <footer id="تواصل معنا" className="bg-gray-900 text-white pt-24 pb-12 relative overflow-hidden">
          <div className="container mx-auto px-6 relative z-10">
              <div className="grid lg:grid-cols-2 gap-16 mb-16">
                  <div className="space-y-8">
                      <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-[#119698] rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg">
                              ر
                          </div>
                          <span className="text-3xl font-bold text-white tracking-tight">رَفـــيــق</span>
                      </div>
                      <p className="text-gray-400 text-lg leading-relaxed max-w-md">
                          نحن هنا لمساعدتك في كل خطوة. تواصل معنا للحصول على مزيد من المعلومات أو المساعدة التقنية.
                      </p>
                      <div className="space-y-4">
                          <div className="flex items-center gap-4 text-gray-300">
                              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                  <Phone className="w-5 h-5" />
                              </div>
                              <span className="font-bold" dir="ltr">+966 50 123 4567</span>
                          </div>
                          <div className="flex items-center gap-4 text-gray-300">
                              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                  <Mail className="w-5 h-5" />
                              </div>
                              <span className="font-bold">support@rafeeq.com</span>
                          </div>
                          <div className="flex items-center gap-4 text-gray-300">
                              <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                                  <MapPin className="w-5 h-5" />
                              </div>
                              <span className="font-bold">الرياض، المملكة العربية السعودية</span>
                          </div>
                      </div>
                  </div>

                  <div className="bg-white/5 rounded-[32px] p-8 border border-white/10 backdrop-blur-sm">
                      <h3 className="text-2xl font-bold mb-6">أرسل لنا رسالة</h3>
                      <form className="space-y-4">
                          <div className="grid grid-cols-2 gap-4">
                              <input type="text" placeholder="الاسم" className="bg-white/10 border-transparent rounded-xl h-12 px-4 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#119698] outline-none transition-all" />
                              <input type="email" placeholder="البريد الإلكتروني" className="bg-white/10 border-transparent rounded-xl h-12 px-4 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#119698] outline-none transition-all" />
                          </div>
                          <textarea placeholder="رسالتك..." className="w-full bg-white/10 border-transparent rounded-xl p-4 h-32 text-white placeholder:text-gray-500 focus:ring-2 focus:ring-[#119698] outline-none transition-all resize-none"></textarea>
                          <Button className="w-full h-12 bg-[#119698] hover:bg-[#0d7a7c] text-white font-bold rounded-xl text-lg">
                              إرسال
                          </Button>
                      </form>
                  </div>
              </div>

              <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
                  <p className="text-gray-500 font-medium">© 2026 رفيق. جميع الحقوق محفوظة.</p>
                  <div className="flex gap-4">
                      {[Twitter, Instagram, Linkedin].map((Icon, i) => (
                          <a key={i} href="#" className="w-10 h-10 rounded-full bg-white/5 hover:bg-[#119698] flex items-center justify-center text-white transition-colors">
                              <Icon className="w-5 h-5" />
                          </a>
                      ))}
                  </div>
              </div>
          </div>
      </footer>

    </div>
  );
}