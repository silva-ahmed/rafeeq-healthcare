import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Play, Pause, RotateCcw, CheckCircle2, Info, ChevronLeft, Clock } from "lucide-react";
import { useState } from "react";
import ReactPlayer from 'react-player';

export default function RafeeqExercise() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);

  return (
    <RafeeqLayout>
      <div className="max-w-5xl mx-auto space-y-8 animate-in fade-in duration-700 pb-12">
        
        {/* Header */}
        <div className="flex items-center gap-2 text-sm text-gray-500 font-medium mb-4">
            <span>الرئيسية</span>
            <ChevronLeft className="w-4 h-4" />
            <span>التمارين</span>
            <ChevronLeft className="w-4 h-4" />
            <span className="text-[#119698] font-bold">تمرين التوازن والمشي</span>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            
            {/* Video Player Section */}
            <div className="lg:col-span-2 space-y-6">
                <div className="relative aspect-video bg-black rounded-[24px] overflow-hidden shadow-2xl group">
                    {/* Placeholder for video player - using an image for mockup */}
                    <div className="absolute inset-0 bg-black/40 flex items-center justify-center z-10 group-hover:bg-black/50 transition-colors cursor-pointer">
                        <div className="w-20 h-20 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 hover:scale-110 transition-transform">
                            <Play className="w-8 h-8 text-white fill-current ml-1" />
                        </div>
                    </div>
                    <img src="https://img.freepik.com/free-photo/physiotherapist-doing-healing-treatment-on-child-s-leg_23-2149028886.jpg" className="w-full h-full object-cover" alt="Exercise Video" />
                    
                    {/* Video Controls Mockup */}
                    <div className="absolute bottom-0 left-0 w-full p-4 bg-gradient-to-t from-black/80 to-transparent text-white z-20">
                        <div className="w-full h-1 bg-white/30 rounded-full mb-4 overflow-hidden">
                            <div className="w-[30%] h-full bg-[#119698]"></div>
                        </div>
                        <div className="flex justify-between items-center">
                            <div className="flex gap-4">
                                <Play className="w-5 h-5 fill-current" />
                                <span className="text-sm font-bold">02:15 / 10:00</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="space-y-4">
                    <h1 className="text-3xl font-extrabold text-gray-900">تمرين تحسين التوازن أثناء المشي</h1>
                    <p className="text-gray-500 leading-relaxed font-medium">
                        يهدف هذا التمرين إلى تقوية عضلات الساقين وتحسين التوازن لدى الطفل. يرجى التأكد من وجود مساحة كافية وآمنة حول الطفل قبل البدء.
                    </p>
                    
                    <div className="flex gap-3 pt-2">
                        <div className="bg-orange-50 text-orange-700 px-4 py-2 rounded-xl font-bold text-sm border border-orange-100 flex items-center gap-2">
                            <Info className="w-4 h-4" />
                            صعوبة متوسطة
                        </div>
                        <div className="bg-blue-50 text-blue-700 px-4 py-2 rounded-xl font-bold text-sm border border-blue-100 flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            10 دقائق
                        </div>
                    </div>
                </div>
            </div>

            {/* Sidebar Controls */}
            <div className="space-y-6">
                <Card className="rounded-[24px] border-none shadow-lg bg-[#119698] text-white overflow-hidden relative">
                    <div className="absolute top-0 right-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                    <CardContent className="p-8 text-center relative z-10">
                        <div className="w-32 h-32 mx-auto relative mb-6">
                            <svg className="w-full h-full transform -rotate-90">
                                <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-white/20" />
                                <circle cx="50%" cy="50%" r="45%" stroke="currentColor" strokeWidth="8" fill="transparent" strokeDasharray="283" strokeDashoffset="200" strokeLinecap="round" className="text-white" />
                            </svg>
                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                <span className="text-3xl font-black">02:15</span>
                                <span className="text-xs font-bold opacity-80">الوقت المنقضي</span>
                            </div>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 mb-4">
                            <Button className="bg-white text-[#119698] hover:bg-gray-100 font-bold h-12 rounded-xl">
                                <Pause className="w-5 h-5 mr-2" /> إيقاف
                            </Button>
                            <Button variant="outline" className="border-white/30 text-white hover:bg-white/10 font-bold h-12 rounded-xl">
                                <RotateCcw className="w-5 h-5 mr-2" /> إعادة
                            </Button>
                        </div>
                        <Button className="w-full bg-[#FF9F1C] hover:bg-[#e0890e] text-white font-bold h-14 rounded-xl shadow-lg">
                            <CheckCircle2 className="w-5 h-5 mr-2" />
                            إتمام التمرين
                        </Button>
                    </CardContent>
                </Card>

                <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white">
                    <CardContent className="p-6">
                        <h3 className="font-bold text-lg text-gray-800 mb-4">تعليمات هامة</h3>
                        <ul className="space-y-4">
                            {[
                                "تأكد من ارتداء الطفل لحذاء مريح",
                                "حافظ على استقامة الظهر أثناء التمرين",
                                "توقف فوراً إذا شعر الطفل بألم",
                                "شجع الطفل باستمرار"
                            ].map((item, i) => (
                                <li key={i} className="flex items-start gap-3 text-sm text-gray-600 font-medium">
                                    <div className="w-5 h-5 rounded-full bg-green-50 text-green-600 flex items-center justify-center shrink-0 mt-0.5">
                                        <span className="text-xs font-bold">{i+1}</span>
                                    </div>
                                    {item}
                                </li>
                            ))}
                        </ul>
                    </CardContent>
                </Card>
            </div>

        </div>
      </div>
    </RafeeqLayout>
  );
}