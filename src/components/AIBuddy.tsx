import { useState, useRef, useEffect } from "react";
import { Card } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Bot, User, Send, Sparkles, Book, Star } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";
import { useLanguage } from "../contexts/LanguageContext";

interface Message {
  role: "user" | "assistant";
  content: string;
  reference?: string;
}

export function AIBuddy() {
  const { t } = useLanguage();
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: t.aiBuddy.greeting,
    },
    {
      role: "user",
      content: "What should I do if I miss a Tawaf round?",
    },
    {
      role: "assistant",
      content:
        "If you're certain you missed a round of Tawaf, you should complete the missing circuit. Tawaf requires 7 complete circuits. If you have doubt about the count, act upon certainty and complete what you're sure about, then make up the uncertain rounds.",
      reference:
        "The Prophet ﷺ said: 'If one of you has doubt in his prayer and does not know how much he has prayed, let him base his prayer on what he is certain of.' (Sahih Muslim 571)",
    },
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({
      behavior: "smooth",
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      role: "user",
      content: input,
    };
    setMessages([...messages, userMessage]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const responses = [
        {
          content:
            "For Sa'i, you should walk at a normal pace, except between the green lights where men are encouraged to walk briskly. Make dua throughout your Sa'i.",
          reference:
            "The Prophet ﷺ walked during Sa'i and increased his pace between the two green markers. (Sahih Muslim)",
        },
        {
          content:
            "Women in ihram may cover their faces when men are around using their hijab or niqab, as long as it doesn't touch the face directly.",
          reference:
            "Aisha (RA) said: 'Riders would pass by us when we were with the Prophet ﷺ in ihram. When they came near, we would lower our jilbabs from our heads over our faces.' (Abu Dawud)",
        },
      ];

      const response =
        responses[Math.floor(Math.random() * responses.length)];
      setMessages((prev) => [
        ...prev,
        { role: "assistant", ...response },
      ]);
      setIsTyping(false);
    }, 1500);
  };

  return (
    <div className="h-screen bg-[#F5EFE6] flex flex-col pb-16">
      {/* Illustrative Header */}
      <div className="relative overflow-hidden flex-shrink-0 h-56">
        {/* Background Gradient */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#2D1810] via-[#4A2F1F] to-[#F5EFE6]" />
        
        {/* Prayer Silhouette Background */}
        <div className="absolute inset-0 opacity-30">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1648889281009-714f97323ce5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcmF5ZXIlMjBzaWxob3VldHRlJTIwc3Bpcml0dWFsfGVufDF8fHx8MTc2MTQ3ODE1Nnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Prayer"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Quran Texture Overlay */}
        <div className="absolute bottom-0 left-0 right-0 h-24 opacity-10">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1721744671779-c6ade1bc64df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxxdXJhbiUyMGJvb2slMjBpc2xhbWljfGVufDF8fHx8MTc2MTQ3MzEzNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Quran"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Decorative Stars */}
        <div className="absolute top-8 right-12 w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-pulse" />
        <div className="absolute top-12 right-20 w-1 h-1 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.5s' }} />
        <div className="absolute top-16 left-16 w-2 h-2 bg-[#D4AF37]/60 rounded-full animate-pulse" style={{ animationDelay: '1s' }} />
        
        {/* Content */}
        <div className="p-6 pt-8 relative z-10">
          <div className="flex items-center gap-4 mb-4">
            <div className="w-16 h-16 rounded-3xl bg-gradient-to-br from-[#D4AF37] to-[#C19A6B] flex items-center justify-center shadow-xl">
              <Bot className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <Star className="w-4 h-4 text-[#D4AF37]" />
                <h1 className="text-white">{t.aiBuddy.title}</h1>
              </div>
              <p className="text-sm text-white/80">
                {t.aiBuddy.subtitle}
              </p>
            </div>
          </div>

          {/* Info Badges */}
          <div className="flex gap-2 mt-6">
            <Badge className="bg-white/10 backdrop-blur-sm text-white border-white/20 border rounded-full px-3 py-1.5">
              <Book className="w-3.5 h-3.5 mr-1.5" />
              {t.aiBuddy.quranicSources}
            </Badge>
            <Badge className="bg-white/10 backdrop-blur-sm text-white border-white/20 border rounded-full px-3 py-1.5">
              <Sparkles className="w-3.5 h-3.5 mr-1.5" />
              {t.aiBuddy.hadithSources}
            </Badge>
          </div>
        </div>

        {/* Bottom Fade */}
        <div className="absolute bottom-0 left-0 right-0 h-12 bg-gradient-to-t from-[#F5EFE6] to-transparent" />
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`flex gap-3 ${
              message.role === "user"
                ? "flex-row-reverse"
                : "flex-row"
            }`}
          >
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center flex-shrink-0 ${
                message.role === "user"
                  ? "bg-gradient-to-br from-[#C19A6B] to-[#B8956A] shadow-md"
                  : "bg-white shadow-lg border border-gray-100"
              }`}
            >
              {message.role === "user" ? (
                <User className="w-5 h-5 text-white" />
              ) : (
                <Bot className="w-5 h-5 text-[#C19A6B]" />
              )}
            </div>
            <div
              className={`flex-1 max-w-[75%] ${message.role === "user" ? "text-right" : ""}`}
            >
              <Card
                className={`p-4 inline-block shadow-lg border-none rounded-3xl ${
                  message.role === "user"
                    ? "bg-gradient-to-br from-[#2D1810] to-[#4A2F1F] text-white rounded-tr-md"
                    : "bg-white text-[#2D1810] rounded-tl-md"
                }`}
              >
                <p className="text-sm leading-relaxed">
                  {message.content}
                </p>
                {message.reference && (
                  <div className="mt-3 pt-3 border-t border-[#D4AF37]/30">
                    <div className="flex items-start gap-2">
                      <Book className="w-4 h-4 text-[#D4AF37] flex-shrink-0 mt-0.5" />
                      <p className="text-xs text-[#8B7355] italic leading-relaxed">
                        {message.reference}
                      </p>
                    </div>
                  </div>
                )}
              </Card>
            </div>
          </div>
        ))}

        {isTyping && (
          <div className="flex gap-3">
            <div className="w-11 h-11 rounded-2xl bg-white shadow-lg border border-gray-100 flex items-center justify-center flex-shrink-0">
              <Bot className="w-5 h-5 text-[#C19A6B]" />
            </div>
            <Card className="p-4 bg-white shadow-lg border-none rounded-3xl rounded-tl-md">
              <div className="flex gap-2">
                <div
                  className="w-2 h-2 bg-[#C19A6B] rounded-full animate-bounce"
                  style={{ animationDelay: "0ms" }}
                />
                <div
                  className="w-2 h-2 bg-[#C19A6B] rounded-full animate-bounce"
                  style={{ animationDelay: "150ms" }}
                />
                <div
                  className="w-2 h-2 bg-[#C19A6B] rounded-full animate-bounce"
                  style={{ animationDelay: "300ms" }}
                />
              </div>
            </Card>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="p-6 bg-white border-t border-gray-100 flex-shrink-0 shadow-lg">
        <div className="flex gap-3">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyPress={(e) =>
              e.key === "Enter" && handleSend()
            }
            placeholder={t.aiBuddy.placeholder}
            className="flex-1 bg-[#F5EFE6] border-none rounded-3xl h-12 px-5"
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim()}
            size="icon"
            className="w-12 h-12 rounded-3xl bg-gradient-to-br from-[#2D1810] to-[#4A2F1F] hover:from-[#4A2F1F] hover:to-[#2D1810] disabled:opacity-50 shadow-lg"
          >
            <Send className="w-5 h-5 text-white" />
          </Button>
        </div>
      </div>
    </div>
  );
}
