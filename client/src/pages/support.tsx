import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot, User, Sparkles } from "lucide-react";
import { useState } from "react";

export default function Support() {
  const [messages, setMessages] = useState([
    {
      id: 1,
      role: "assistant",
      content: "Hello! I'm Kindred AI, your family health assistant. How can I help you today? I can answer questions about child development, symptoms, or help you find a specialist."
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
          content: "I understand your concern. While I can provide general information, for specific medical advice, I recommend scheduling a consultation with one of our pediatricians. Would you like me to help you find an available specialist?" 
        }
      ]);
    }, 1000);
    
    setInput("");
  };

  return (
    <div className="container mx-auto px-4 py-8 h-[calc(100vh-80px)] flex flex-col animate-in fade-in duration-500">
      <div className="text-center mb-6">
        <div className="inline-flex items-center justify-center p-3 bg-primary/10 rounded-full mb-3">
          <Sparkles className="w-6 h-6 text-primary" />
        </div>
        <h1 className="font-display font-bold text-2xl">AI Support Assistant</h1>
        <p className="text-muted-foreground">Always here to help with your parenting questions</p>
      </div>

      <div className="flex-1 bg-white rounded-2xl shadow-xl border overflow-hidden flex flex-col max-w-4xl mx-auto w-full">
        <ScrollArea className="flex-1 p-6">
          <div className="space-y-6">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex items-start gap-4 ${
                  msg.role === "user" ? "flex-row-reverse" : ""
                }`}
              >
                <Avatar className={`w-10 h-10 border-2 ${msg.role === "assistant" ? "bg-primary/10 border-primary/20" : "bg-gray-100 border-white"}`}>
                  {msg.role === "assistant" ? (
                    <div className="w-full h-full flex items-center justify-center text-primary">
                       <Bot className="w-6 h-6" />
                    </div>
                  ) : (
                    <AvatarFallback><User className="w-5 h-5" /></AvatarFallback>
                  )}
                </Avatar>
                
                <div
                  className={`p-4 rounded-2xl max-w-[80%] text-sm leading-relaxed ${
                    msg.role === "assistant"
                      ? "bg-gray-50 text-foreground rounded-tl-none"
                      : "bg-primary text-white rounded-tr-none shadow-md"
                  }`}
                >
                  {msg.content}
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>

        <div className="p-4 bg-gray-50 border-t">
          <form 
            className="flex gap-2 max-w-4xl mx-auto"
            onSubmit={(e) => { e.preventDefault(); handleSend(); }}
          >
            <Input 
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your question here..." 
              className="flex-1 bg-white border-gray-200 h-12 rounded-xl focus-visible:ring-primary"
            />
            <Button type="submit" size="icon" className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 shadow-md">
              <Send className="w-5 h-5" />
            </Button>
          </form>
          <p className="text-xs text-center text-muted-foreground mt-2">
            AI can make mistakes. Please verify important medical information with a specialist.
          </p>
        </div>
      </div>
    </div>
  );
}