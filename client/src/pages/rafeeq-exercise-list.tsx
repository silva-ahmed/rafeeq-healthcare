import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Search, Filter, Play, Clock, Info } from "lucide-react";
import { Link } from "wouter";

const exercises = [
    { id: 1, title: "تمرين التوازن والمشي", duration: "10 دقائق", difficulty: "متوسط", thumbnail: "https://img.freepik.com/free-photo/physiotherapist-doing-healing-treatment-on-child-s-leg_23-2149028886.jpg" },
    { id: 2, title: "تقوية عضلات الظهر", duration: "15 دقيقة", difficulty: "سهل", thumbnail: "https://img.freepik.com/free-photo/physiotherapist-working-with-patient-clinic_23-2149028867.jpg" },
    { id: 3, title: "تحسين حركة اليدين", duration: "12 دقيقة", difficulty: "صعب", thumbnail: "https://img.freepik.com/free-photo/mother-helping-her-son-with-cp-do-exercises_23-2149363842.jpg" },
    { id: 4, title: "تمارين التمدد الصباحية", duration: "8 دقائق", difficulty: "سهل", thumbnail: "https://img.freepik.com/free-photo/doctor-stretching-arm-little-boy_329181-7650.jpg" },
    { id: 5, title: "تمرين الكرة العلاجية", duration: "20 دقيقة", difficulty: "متوسط", thumbnail: "https://img.freepik.com/free-photo/physiotherapist-helping-little-boy-exercise-with-gym-ball_23-2149363829.jpg" },
];

export default function RafeeqExerciseList() {
  return (
    <RafeeqLayout>
      <div className="space-y-8 animate-in fade-in duration-700 pb-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">تمارين طفلك 💪</h1>
                <p className="text-gray-500 font-medium">مكتبة شاملة من التمارين المخصصة لحالة طفلك</p>
            </div>
        </div>

        {/* Search */}
        <div className="bg-white p-4 rounded-[24px] shadow-sm border border-gray-100 flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
                <Input placeholder="ابحث عن تمرين..." className="h-12 bg-gray-50 border-transparent rounded-xl pr-12 text-lg focus:bg-white focus:border-[#119698] transition-all" />
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
            </div>
            <Button variant="outline" className="h-12 rounded-xl border-gray-200 hover:border-[#119698] hover:text-[#119698] font-bold gap-2">
                <Filter className="w-4 h-4" />
                تصفية
            </Button>
        </div>

        {/* Exercises Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {exercises.map((exercise) => (
                <Link key={exercise.id} href={`/exercise/${exercise.id}`}>
                    <Card className="border border-gray-100 shadow-sm hover:shadow-xl hover:border-[#119698]/30 transition-all rounded-[24px] bg-white group cursor-pointer overflow-hidden h-full">
                        <div className="h-48 relative overflow-hidden">
                            <img src={exercise.thumbnail} alt={exercise.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors flex items-center justify-center opacity-0 group-hover:opacity-100">
                                <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40">
                                    <Play className="w-6 h-6 text-white fill-current ml-1" />
                                </div>
                            </div>
                            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-gray-700 shadow-sm">
                                {exercise.difficulty}
                            </div>
                        </div>
                        <CardContent className="p-5">
                            <h3 className="font-bold text-lg text-gray-900 mb-2 line-clamp-1">{exercise.title}</h3>
                            <div className="flex items-center gap-4 text-sm font-medium text-gray-500">
                                <div className="flex items-center gap-1">
                                    <Clock className="w-4 h-4 text-[#119698]" />
                                    {exercise.duration}
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>

      </div>
    </RafeeqLayout>
  );
}