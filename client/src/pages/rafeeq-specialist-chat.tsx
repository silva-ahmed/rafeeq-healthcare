import RafeeqSpecialistLayout from "@/components/rafeeq-specialist-layout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Send, Image, Mic, User, Search, MoreVertical } from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

const chats = [
    { id: 1, name: "أم أحمد (أحمد إبراهيم)", lastMsg: "شكراً دكتورة، سنقوم بالتمارين", time: "10:30 ص", unread: 2, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=child1" },
    { id: 2, name: "أبو ليلى (ليلى خالد)", lastMsg: "هل يمكن تغيير موعد الغد؟", time: "أمس", unread: 0, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=child4" },
    { id: 3, name: "أم عمر (عمر فاروق)", lastMsg: "عمر تحسن كثيراً في المشي!", time: "أمس", unread: 0, image: "https://api.dicebear.com/7.x/avataaars/svg?seed=child3" },
];

export default function RafeeqSpecialistChat() {
  const [selectedChat, setSelectedChat] = useState(1);
  const [messages, setMessages] = useState([
    { id: 1, role: "user", content: "صباح الخير دكتورة سارة" },
    { id: 2, role: "user", content: "أردت أن أشاركك فيديو لأحمد وهو يقوم بتمارين التوازن اليوم" },
    { id: 3, role: "user", content: "🎥 فيديو_تمرين.mp4" },
    { id: 4, role: "me", content: "صباح النور أم أحمد! ممتاز جداً، سأطلع عليه وأخبرك بملاحظاتي." },
    { id: 5, role: "user", content: "شكراً دكتورة، سنقوم بالتمارين كما طلبتي" },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages(prev => [...prev, { id: Date.now(), role: "me", content: input }]);
    setInput("");
  };

  return (
    <RafeeqSpecialistLayout>
      <div className="flex h-[calc(100vh-140px)] gap-6 animate-in fade-in duration-700">
        
        {/* Chat List */}
        <div className="w-80 bg-white rounded-[24px] border border-gray-100 shadow-sm flex flex-col overflow-hidden hidden md:flex">
            <div className="p-4 border-b border-gray-50">
                <h2 className="font-bold text-lg mb-4">الرسائل</h2>
                <div className="relative">
                    <Input placeholder="بحث..." className="bg-gray-50 border-transparent rounded-xl pr-10" />
                    <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 w-4 h-4" />
                </div>
            </div>
            <div className="flex-1 overflow-y-auto p-2 space-y-1">
                {chats.map(chat => (
                    <button 
                        key={chat.id} 
                        onClick={() => setSelectedChat(chat.id)}
                        className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all text-right ${selectedChat === chat.id ? "bg-[#2EC4B6]/10" : "hover:bg-gray-50"}`}
                    >
                        <div className="relative">
                            <Avatar className="h-12 w-12 border border-gray-100">
                                <AvatarImage src={chat.image} />
                                <AvatarFallback>PT</AvatarFallback>
                            </Avatar>
                            {chat.unread > 0 && (
                                <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 text-white rounded-full flex items-center justify-center text-[10px] font-bold border-2 border-white">
                                    {chat.unread}
                                </span>
                            )}
                        </div>
                        <div className="flex-1 min-w-0">
                            <div className="flex justify-between items-baseline mb-1">
                                <h4 className={`text-sm font-bold truncate ${selectedChat === chat.id ? "text-[#2EC4B6]" : "text-gray-900"}`}>{chat.name}</h4>
                                <span className="text-[10px] text-gray-400">{chat.time}</span>
                            </div>
                            <p className="text-xs text-gray-500 truncate">{chat.lastMsg}</p>
                        </div>
                    </button>
                ))}
            </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 bg-white rounded-[24px] border border-gray-100 shadow-sm flex flex-col overflow-hidden">
            <div className="p-4 border-b border-gray-50 flex items-center justify-between">
                <div className="flex items-center gap-3">
                    <Avatar className="h-10 w-10 border border-gray-100">
                        <AvatarImage src={chats[0].image} />
                        <AvatarFallback>PT</AvatarFallback>
                    </Avatar>
                    <div>
                        <h3 className="font-bold text-gray-900">أم أحمد (أحمد إبراهيم)</h3>
                        <p className="text-xs text-green-500 font-bold flex items-center gap-1">
                            <span className="w-1.5 h-1.5 bg-green-500 rounded-full"></span>
                            متصل الآن
                        </p>
                    </div>
                </div>
                <Button variant="ghost" size="icon" className="rounded-full text-gray-400">
                    <MoreVertical className="w-5 h-5" />
                </Button>
            </div>

            <ScrollArea className="flex-1 p-6 bg-[#F8FAFC]">
                <div className="space-y-6">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex items-end gap-3 ${msg.role === "me" ? "flex-row-reverse" : ""}`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 border ${msg.role === "me" ? "bg-[#2EC4B6] border-[#2EC4B6] text-white" : "bg-white border-gray-200 text-gray-400"}`}>
                                <User className="w-4 h-4" />
                            </div>
                            <div
                                className={`p-4 rounded-[20px] max-w-[75%] text-sm font-medium leading-relaxed shadow-sm ${
                                    msg.role === "me"
                                    ? "bg-[#2EC4B6] text-white rounded-tl-none shadow-[#2EC4B6]/20"
                                    : "bg-white text-gray-700 rounded-tr-none border border-gray-100"
                                }`}
                            >
                                {msg.content}
                            </div>
                        </div>
                    ))}
                </div>
            </ScrollArea>

            <div className="p-4 bg-white border-t border-gray-50">
                <form 
                    className="flex gap-2 items-center bg-gray-50 p-2 pl-3 rounded-[20px] border border-gray-100 focus-within:border-[#2EC4B6] focus-within:bg-white focus-within:shadow-md transition-all"
                    onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                >
                    <div className="flex gap-1">
                        <Button type="button" size="icon" variant="ghost" className="text-gray-400 hover:text-[#2EC4B6] hover:bg-white rounded-full w-9 h-9">
                            <Image className="w-5 h-5" />
                        </Button>
                        <Button type="button" size="icon" variant="ghost" className="text-gray-400 hover:text-[#2EC4B6] hover:bg-white rounded-full w-9 h-9">
                            <Mic className="w-5 h-5" />
                        </Button>
                    </div>
                    
                    <Input 
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="اكتب رسالتك..." 
                        className="flex-1 bg-transparent border-none shadow-none focus-visible:ring-0 text-base h-10 font-medium"
                    />
                    
                    <Button type="submit" size="icon" disabled={!input.trim()} className="h-10 w-10 rounded-xl bg-[#2EC4B6] hover:bg-[#25a094] text-white shadow-sm transition-all hover:scale-105">
                        <Send className="w-5 h-5" />
                    </Button>
                </form>
            </div>
        </div>

      </div>
    </RafeeqSpecialistLayout>
  );
}