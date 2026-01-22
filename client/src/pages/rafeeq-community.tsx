import RafeeqLayout from "@/components/rafeeq-layout";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { MessageSquare, Heart, Share2, Search, Filter, MoreHorizontal, ThumbsUp } from "lucide-react";

const posts = [
    {
        id: 1,
        author: "أم سارة",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=sara",
        time: "منذ ساعتين",
        content: "تجربتي مع العلاج الوظيفي كانت ممتازة بفضل الله ثم بفضل برنامج رفيق. تحسن ملحوظ في حركة اليد لابنتي سارة.",
        likes: 24,
        comments: 12,
        tags: ["تجربة نجاح", "علاج وظيفي"]
    },
    {
        id: 2,
        author: "أبو خالد",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=khaled",
        time: "منذ 5 ساعات",
        content: "هل يوجد أحد جرب مركز الأمل للعلاج الطبيعي؟ أبحث عن توصيات لأخصائيين جيدين هناك.",
        likes: 8,
        comments: 34,
        tags: ["استفسار", "توصيات"]
    },
    {
        id: 3,
        author: "د. ليلى",
        avatar: "https://api.dicebear.com/7.x/avataaars/svg?seed=laila",
        role: "أخصائي تخاطب",
        time: "منذ يوم واحد",
        content: "نصيحة اليوم: التحدث المستمر مع الطفل حتى لو لم يستجب يساعد بشكل كبير في تطور مراكز اللغة في الدماغ.",
        likes: 156,
        comments: 42,
        tags: ["نصائح طبية", "تخاطب"]
    }
];

export default function RafeeqCommunity() {
  return (
    <RafeeqLayout>
      <div className="space-y-8 animate-in fade-in duration-700">
        
        <div className="flex flex-col md:flex-row justify-between items-end gap-4">
            <div>
                <h1 className="text-3xl font-extrabold text-gray-900 mb-2">مجتمع رفيق 🤝</h1>
                <p className="text-gray-500 font-medium">شارك تجربتك وتواصل مع عائلات وأخصائيين</p>
            </div>
            <Button className="bg-[#119698] hover:bg-[#0d7a7c] text-white rounded-xl shadow-lg font-bold">
                كتابة منشور جديد
            </Button>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
                
                {/* Write Post Box */}
                <Card className="rounded-[24px] border-none shadow-sm bg-white overflow-hidden">
                    <CardContent className="p-6">
                        <div className="flex gap-4">
                            <div className="w-12 h-12 rounded-full bg-gray-100 overflow-hidden border border-gray-200 flex-shrink-0">
                                <img src="https://api.dicebear.com/7.x/avataaars/svg?seed=ibrahim" className="w-full h-full" alt="User" />
                            </div>
                            <div className="flex-1">
                                <Input className="bg-gray-50 border-transparent h-12 rounded-xl text-lg mb-3 focus:bg-white transition-all" placeholder="بم تفكر اليوم؟" />
                                <div className="flex justify-between items-center">
                                    <div className="flex gap-2">
                                        <Button variant="ghost" size="sm" className="text-gray-500 hover:text-[#119698] hover:bg-[#119698]/5 rounded-lg">
                                            <Share2 className="w-4 h-4 ml-2" />
                                            صورة/فيديو
                                        </Button>
                                    </div>
                                    <Button size="sm" className="bg-[#119698] hover:bg-[#0d7a7c] rounded-lg font-bold">نشر</Button>
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>

                {/* Posts Feed */}
                {posts.map((post) => (
                    <Card key={post.id} className="rounded-[24px] border border-gray-100 shadow-sm hover:shadow-md transition-all bg-white">
                        <CardContent className="p-6">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-full overflow-hidden border border-gray-100">
                                        <img src={post.avatar} alt={post.author} className="w-full h-full" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-2">
                                            <h3 className="font-bold text-gray-900">{post.author}</h3>
                                            {post.role && <Badge className="bg-[#119698]/10 text-[#119698] hover:bg-[#119698]/20 border-0">{post.role}</Badge>}
                                        </div>
                                        <p className="text-xs text-gray-400 font-medium">{post.time}</p>
                                    </div>
                                </div>
                                <Button variant="ghost" size="icon" className="rounded-full text-gray-400">
                                    <MoreHorizontal className="w-5 h-5" />
                                </Button>
                            </div>
                            
                            <p className="text-gray-700 leading-relaxed font-medium mb-4 text-lg">
                                {post.content}
                            </p>

                            <div className="flex flex-wrap gap-2 mb-6">
                                {post.tags.map(tag => (
                                    <span key={tag} className="text-xs font-bold text-gray-500 bg-gray-50 px-2 py-1 rounded-md">#{tag}</span>
                                ))}
                            </div>

                            <div className="flex items-center justify-between border-t border-gray-50 pt-4">
                                <Button variant="ghost" className="flex-1 text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-xl gap-2 h-10">
                                    <Heart className="w-5 h-5" />
                                    <span className="font-bold">{post.likes}</span>
                                </Button>
                                <Button variant="ghost" className="flex-1 text-gray-500 hover:text-[#119698] hover:bg-[#119698]/5 rounded-xl gap-2 h-10">
                                    <MessageSquare className="w-5 h-5" />
                                    <span className="font-bold">{post.comments}</span>
                                </Button>
                                <Button variant="ghost" className="flex-1 text-gray-500 hover:text-blue-500 hover:bg-blue-50 rounded-xl gap-2 h-10">
                                    <Share2 className="w-5 h-5" />
                                    <span className="font-bold">مشاركة</span>
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            {/* Sidebar Widgets */}
            <div className="space-y-6">
                <Card className="rounded-[24px] border border-gray-100 shadow-sm bg-white sticky top-24">
                    <CardContent className="p-6 space-y-6">
                        <div>
                            <h3 className="font-bold text-lg mb-4">المواضيع الشائعة 🔥</h3>
                            <div className="flex flex-wrap gap-2">
                                {["علاج طبيعي", "تغذية", "نصائح", "أجهزة مساعدة", "قصص نجاح", "استفسارات"].map(tag => (
                                    <Badge key={tag} variant="secondary" className="bg-gray-50 hover:bg-gray-100 text-gray-600 cursor-pointer py-1.5 px-3 rounded-lg text-sm">
                                        #{tag}
                                    </Badge>
                                ))}
                            </div>
                        </div>
                        
                        <div>
                            <h3 className="font-bold text-lg mb-4">أعضاء نشطين</h3>
                            <div className="flex -space-x-3 space-x-reverse">
                                {[1,2,3,4,5].map(i => (
                                    <div key={i} className="w-10 h-10 rounded-full border-2 border-white overflow-hidden">
                                        <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${i*55}`} className="w-full h-full" alt="User" />
                                    </div>
                                ))}
                                <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500 border-2 border-white">
                                    +90
                                </div>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
      </div>
    </RafeeqLayout>
  );
}