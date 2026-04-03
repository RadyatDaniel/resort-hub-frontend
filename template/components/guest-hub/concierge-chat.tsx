"use client";

import { useState } from "react";
import { MessageCircle, X, Send, Sparkles, Calendar, TreePine, Percent } from "lucide-react";
import { cn } from "@/lib/utils";

interface SuggestedAction {
  id: string;
  label: string;
  icon: "spa" | "calendar" | "garden" | "discount";
  discount?: string;
}

interface Message {
  id: string;
  type: "user" | "bot";
  content: string;
  timestamp: Date;
}

const iconMap = {
  spa: Sparkles,
  calendar: Calendar,
  garden: TreePine,
  discount: Percent,
};

const defaultSuggestions: SuggestedAction[] = [
  { id: "1", label: "Book Spa", icon: "spa", discount: "15% Off" },
  { id: "2", label: "Reserve Dinner", icon: "calendar" },
  { id: "3", label: "Explore Garden", icon: "garden" },
  { id: "4", label: "View Offers", icon: "discount" },
];

export function ConciergeChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      type: "bot",
      content: "Hello! I'm your AI concierge. How can I make your stay exceptional today?",
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState("");

  const handleSendMessage = () => {
    if (!inputValue.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: inputValue,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");

    // Simulate bot response
    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: "I'd be happy to help with that! Let me check our availability and get back to you with the best options.",
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 1000);
  };

  const handleSuggestionClick = (suggestion: SuggestedAction) => {
    const userMessage: Message = {
      id: Date.now().toString(),
      type: "user",
      content: suggestion.label,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);

    setTimeout(() => {
      const botMessage: Message = {
        id: (Date.now() + 1).toString(),
        type: "bot",
        content: `Great choice! I'm preparing your ${suggestion.label.toLowerCase()} request. ${suggestion.discount ? `Don't forget your ${suggestion.discount} discount!` : ""}`,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, botMessage]);
    }, 800);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={cn(
          "fixed bottom-24 right-4 z-40 w-14 h-14 rounded-full shadow-xl flex items-center justify-center transition-all duration-300 hover:scale-110",
          "bg-gradient-to-br from-primary to-savanna-forest-light",
          isOpen && "opacity-0 pointer-events-none"
        )}
      >
        <MessageCircle className="w-6 h-6 text-savanna-gold" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-savanna-gold rounded-full flex items-center justify-center">
          <span className="text-[10px] font-bold text-savanna-forest">1</span>
        </span>
      </button>

      {/* Chat Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex flex-col bg-background animate-slide-up">
          {/* Chat Header */}
          <div className="glass-forest p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-savanna-gold/20 flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-savanna-gold" />
              </div>
              <div>
                <h3 className="font-semibold text-savanna-cream">AI Concierge</h3>
                <p className="text-xs text-savanna-gold-light">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="w-8 h-8 rounded-full bg-savanna-forest-light/50 flex items-center justify-center hover:bg-savanna-forest-light transition-colors"
            >
              <X className="w-4 h-4 text-savanna-cream" />
            </button>
          </div>

          {/* Suggested Actions */}
          <div className="p-4 border-b border-border">
            <p className="text-xs text-muted-foreground mb-2">Quick Actions</p>
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {defaultSuggestions.map((suggestion) => {
                const Icon = iconMap[suggestion.icon];
                return (
                  <button
                    key={suggestion.id}
                    onClick={() => handleSuggestionClick(suggestion)}
                    className="flex items-center gap-2 px-3 py-2 rounded-full bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-colors whitespace-nowrap"
                  >
                    <Icon className="w-4 h-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">{suggestion.label}</span>
                    {suggestion.discount && (
                      <span className="text-xs bg-savanna-gold text-savanna-forest px-1.5 py-0.5 rounded-full font-semibold">
                        {suggestion.discount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {messages.map((message) => (
              <div
                key={message.id}
                className={cn(
                  "flex",
                  message.type === "user" ? "justify-end" : "justify-start"
                )}
              >
                <div
                  className={cn(
                    "max-w-[80%] rounded-2xl px-4 py-3",
                    message.type === "user"
                      ? "bg-primary text-primary-foreground rounded-br-sm"
                      : "glass border border-border rounded-bl-sm"
                  )}
                >
                  <p className="text-sm">{message.content}</p>
                  <p
                    className={cn(
                      "text-[10px] mt-1",
                      message.type === "user" ? "text-primary-foreground/70" : "text-muted-foreground"
                    )}
                  >
                    {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-4 border-t border-border bg-card">
            <div className="flex items-center gap-3">
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
                placeholder="Ask me anything..."
                className="flex-1 px-4 py-3 rounded-full bg-muted border border-border focus:outline-none focus:ring-2 focus:ring-primary text-sm"
              />
              <button
                onClick={handleSendMessage}
                disabled={!inputValue.trim()}
                className="w-12 h-12 rounded-full bg-primary flex items-center justify-center hover:bg-primary/90 transition-colors disabled:opacity-50"
              >
                <Send className="w-5 h-5 text-primary-foreground" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
