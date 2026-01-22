import RafeeqSpecialistLayout from "@/components/rafeeq-specialist-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Award, Star, Clock } from "lucide-react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

export default function RafeeqSpecialistProfile() {
  return (
    <RafeeqSpecialistLayout>
      <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in duration-700 pb-10">
        
        {/* Profile Header */}
        <div className="relative rounded-[32px] overflow-hidden bg-white border border-gray-100 shadow-lg">
            <div className="h-48 bg-gradient-to-r from-[#2EC4B6] to-[#208b81]"></div>
            <div className="px-8 pb-8 relative">
                <div className="flex flex-col md:flex-row items-end -mt-16 gap-6">
                    <div className="w-32 h-32 rounded-[24px] border-4 border-white shadow-lg overflow-hidden bg-white">
                        <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=doctor" className="w-full h-full object-cover" alt="Doctor" />
                    </div>
                    <div className="flex-1 mb-2">
                        <h1 className="text-3xl font-black text-gray-900 mb-1">د. سارة الأحمد</h1>
                        <p className="text-[#2EC4B6] font-bold text-lg">أخصائي علاج طبيعي وتأهيل أطفال</p>
                    </div>
                    <div className="flex gap-3 mb-2">
                        <Button className="bg-[#2EC4B6] hover:bg-[#25a094] text-white rounded-xl font-bold shadow-lg">
                            تعديل الملف
                        </Button>
                    </div>
                </div>
            </div>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            
            {/* Sidebar Info */}
            <div className="space-y-6">
                <Card className="rounded-[24px] border-none shadow-sm bg-white">
                    <CardContent className="p-6 space-y-5">
                        <h3 className="font-bold text-gray-900 border-b border-gray-50 pb-2">معلومات التواصل</h3>
                        <div className="space-y-4">
                            <div className="flex items-center gap-3 text-gray-600 font-medium">
                                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[#2EC4B6]">
                                    <MapPin className="w-4 h-4" />
                                </div>
                                <span className="text-sm">الرياض، حي النخيل</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600 font-medium">
                                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[#2EC4B6]">
                                    <Phone className="w-4 h-4" />
                                </div>
                                <span className="text-sm" dir="ltr">+966 50 123 4567</span>
                            </div>
                            <div className="flex items-center gap-3 text-gray-600 font-medium">
                                <div className="w-8 h-8 rounded-lg bg-gray-50 flex items-center justify-center text-[#2EC4B6]">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <span className="text-sm">dr.sara@rafeeq.com</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card className="rounded-[24px] border-none shadow-sm bg-white">
                    <CardContent className="p-6">
                        <div className="flex items-center gap-2 mb-4">
                            <Star className="w-5 h-5 text-yellow-500 fill-current" />
                            <h3 className="font-bold text-gray-900">التقييمات</h3>
                        </div>
                        <div className="text-center py-4 bg-gray-50 rounded-2xl border border-gray-100">
                            <span className="block text-4xl font-black text-gray-900 mb-1">4.9</span>
                            <div className="flex justify-center gap-1 text-yellow-400 text-xs mb-2">
                                {[1,2,3,4,5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                            </div>
                            <span className="text-sm text-gray-500 font-bold">124 مراجعة</span>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Main Content */}
            <div className="md:col-span-2 space-y-6">
                <Card className="rounded-[24px] border-none shadow-sm bg-white">
                    <CardContent className="p-8">
                        <h3 className="font-bold text-xl text-gray-900 mb-4 flex items-center gap-2">
                            <Award className="w-5 h-5 text-[#2EC4B6]" />
                            نبذة عني
                        </h3>
                        <p className="text-gray-600 leading-relaxed font-medium">
                            أخصائية علاج طبيعي حاصلة على درجة الماجستير في تأهيل الأطفال ذوي الاحتياجات الخاصة. خبرة تزيد عن 10 سنوات في التعامل مع حالات الشلل الدماغي، التأخر الحركي، وتشوهات العمود الفقري. أؤمن بأهمية التدخل المبكر والعمل التكاملي مع الأسرة لتحقيق أفضل النتائج.
                        </p>
                        
                        <h3 className="font-bold text-xl text-gray-900 mt-8 mb-4 flex items-center gap-2">
                            <Clock className="w-5 h-5 text-[#2EC4B6]" />
                            ساعات العمل
                        </h3>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center">
                                <span className="block font-bold text-gray-900 mb-1">الأحد - الخميس</span>
                                <span className="text-sm text-gray-500">09:00 ص - 05:00 م</span>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-xl border border-gray-100 text-center">
                                <span className="block font-bold text-gray-900 mb-1">السبت</span>
                                <span className="text-sm text-gray-500">10:00 ص - 02:00 م</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>

        </div>
      </div>
    </RafeeqSpecialistLayout>
  );
}