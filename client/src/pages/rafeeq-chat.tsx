import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot, Sparkles, User, Image, Mic, MoreVertical } from "lucide-react";
import { useState } from "react";
import RafeeqLayout from "@/components/rafeeq-layout";

export default function RafeeqChat() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content: "أهلاً بك يا إبراهيم! 👋 \n أنا مساعد رفيق الذكي، هنا لمساعدتك في أي استفسار طبي أو تربوي يخص طفلك."
    }
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    
    setMessages(prev => [
      ...prev,
      { id: Date.now(), role: "user", content: input }
    ]);
    
    // Simulate AI response
    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        { 
          id: Date.now() + 1, 
          role: "assistant", 
          content: "شكراً لسؤالك. بناءً على حالة طفلك، أنصح بالتركيز على تمارين التوازن اليوم. هل ترغب في رؤية فيديو توضيحي للتمرين المقترح؟" 
        }
      ]);
    }, 1000);
    
    setInput("");
  };

  return (
    <RafeeqLayout>
      <div className="h-[calc(100vh-140px)] flex flex-col max-w-5xl mx-auto bg-white rounded-[32px] shadow-xl overflow-hidden border border-gray-100 animate-in fade-in zoom-in-95 duration-500">
        
        {/* Chat Header */}
        <div className="bg-white border-b border-gray-100 p-6 flex items-center justify-between shadow-sm z-10">
            <div className="flex items-center gap-5">
                <div className="w-14 h-14 bg-gradient-to-tr from-[#119698] to-[#2EC4B6] rounded-2xl flex items-center justify-center shadow-lg shadow-[#119698]/20 relative">
                    <Sparkles className="w-7 h-7 text-white" />
                    <span className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 rounded-full border-2 border-white"></span>
                </div>
                <div>
                    <h2 className="text-xl font-black text-gray-900">مساعد رفيق الذكي</h2>
                    <p className="text-gray-500 text-sm font-medium flex items-center gap-2">
                        مدعوم بالذكاء الاصطناعي الطبي
                    </p>
                </div>
            </div>
            <Button variant="ghost" size="icon" className="rounded-full hover:bg-gray-50">
                <MoreVertical className="w-6 h-6 text-gray-400" />
            </Button>
        </div>

        {/* Messages Area */}
        <ScrollArea className="flex-1 p-8 bg-[#F8FAFC]">
          <div className="space-y-8">
            <div className="flex justify-center">
                <span className="bg-gray-200 text-gray-500 text-xs font-bold px-3 py-1 rounded-full">اليوم</span>
            </div>
            
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-end gap-4 group ${
                  msg.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 shadow-md ${
                    msg.role === "assistant" ? "bg-white text-[#119698]" : "bg-[#119698] text-white"
                }`}>
                    {msg.role === "assistant" ? <Bot className="w-6 h-6" /> : <User className="w-6 h-6" />}
                </div>
                
                <div
                  className={`p-6 rounded-[24px] max-w-[75%] text-base leading-relaxed shadow-sm font-medium whitespace-pre-line ${
                    msg.role === "assistant"
                      ? "bg-white text-gray-700 rounded-tr-none border border-gray-100"
                      : "bg-[#119698] text-white rounded-tl-none shadow-lg shadow-[#119698]/20"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        {/* Input Area */}
        <div className="p-6 bg-white border-t border-gray-100">
          <form 
            className="flex gap-3 items-end bg-gray-50 p-2 pl-3 rounded-[24px] border-2 border-transparent focus-within:border-[#119698]/30 focus-within:bg-white focus-within:shadow-lg transition-all duration-300"
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          >
            <div className="flex gap-1 pb-2 pr-2">
                <Button type="button" size="icon" variant="ghost" className="text-gray-400 hover:text-[#119698] hover:bg-gray-100 rounded-full w-10 h-10 transition-colors">
                    <Image className="w-5 h-5" />
                </Button>
                <Button type="button" size="icon" variant="ghost" className="text-gray-400 hover:text-[#119698] hover:bg-gray-100 rounded-full w-10 h-10 transition-colors">
                    <Mic className="w-5 h-5" />
                </Button>
            </div>
            
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="اكتب رسالتك هنا..." 
              className="flex-1 bg-transparent border-none shadow-none focus-visible:ring-0 text-lg h-14 font-medium placeholder:text-gray-400"
            />
            
            <Button type="submit" size="icon" disabled={!input.trim()} className="h-12 w-12 rounded-[18px] bg-[#119698] hover:bg-[#0d7a7c] text-white shadow-md disabled:opacity-50 disabled:cursor-not-allowed transition-all hover:scale-105 active:scale-95 mb-1">
              <Send className="w-5 h-5 ml-0.5" />
            </Button>
          </form>
          <p className="text-xs text-center text-gray-400 mt-3 font-medium">
            هذا المساعد الذكي يقدم نصائح عامة ولا يغني عن استشارة الطبيب المختص.
          </p>
        </div>
      </div>
    </RafeeqLayout>
  );
}