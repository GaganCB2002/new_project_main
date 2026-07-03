"use client";

import { useState, useRef, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Send, Bot, User, Sparkles, Plus, MessageSquare, Zap, Target, TrendingUp } from "lucide-react";

interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: Date;
}

const quickPrompts = [
  { icon: Sparkles, label: "Plan my day" },
  { icon: Zap, label: "Suggest a workout" },
  { icon: TrendingUp, label: "Analyze my productivity" },
  { icon: Target, label: "What should I focus on?" },
];

const conversations = [
  { id: "1", title: "Daily Planning", preview: "Let me optimize your schedule...", active: true },
  { id: "2", title: "Workout Ideas", preview: "Here's a 30-min HIIT...", active: false },
  { id: "3", title: "Productivity Tips", preview: "Based on your patterns...", active: false },
];

const aiResponses: Record<string, string> = {
  "Plan my day": "Based on your calendar and tasks, here's your optimized schedule:\n\n**Morning (Peak Focus)**\n- 09:00-11:00: Project Architecture (Deep Work)\n- 11:00-11:30: Email & Messages\n\n**Afternoon**\n- 13:00-14:30: Code Reviews\n- 14:30-15:00: Team Sync\n- 15:00-16:00: Documentation\n\n**Evening**\n- 16:30-17:00: Plan Tomorrow\n\n💡 **Tip:** You have 3 high-priority tasks. I've scheduled them during your peak productivity window.",
  "Suggest a workout": "Here's a 30-minute HIIT workout tailored to your fitness level:\n\n1. **Warm-up** (5 min)\n   - Jumping jacks\n   - Arm circles\n   - Leg swings\n\n2. **Main Set** (20 min, 45s on / 15s rest)\n   - Burpees\n   - Mountain climbers\n   - Squat jumps\n   - Plank jacks\n   - High knees\n\n3. **Cool-down** (5 min)\n   - Hamstring stretch\n   - Quad stretch\n   - Deep breathing\n\n🔥 You're on a 14-day streak! Keep it up!",
  "Analyze my productivity": "📊 **Weekly Performance Report**\n\n| Metric | Value | Change |\n|--------|-------|--------|\n| Tasks Completed | 42/50 | +12% 📈 |\n| Focus Hours | 28.5h | +2h |\n| Habits Streak | 14 days | 🔥 |\n| Avg Score | 86/100 | +5 |\n\n**Key Insights:**\n- Your peak productivity hours are 9-11 AM\n- You're most consistent with morning habits\n- Task completion drops after 3 PM\n\n**Recommendation:** Schedule creative work before lunch and administrative tasks after 3 PM.",
  "What should I focus on?": "🎯 **Today's Priority Matrix**\n\n**Urgent & Important**\n1. Project Report - Due today at 5 PM\n2. Client Presentation - Tomorrow 10 AM\n\n**Important, Not Urgent**\n3. Skill Development - 30 min recommended\n4. Exercise - Maintain your streak!\n\n**Quick Wins**\n5. Review PR #42\n6. Update team Wiki\n\n⚡ I've already updated your daily plan. Check the Planner tab!",
};

function generateResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("plan") || lower.includes("schedule")) return aiResponses["Plan my day"];
  if (lower.includes("workout") || lower.includes("exercise") || lower.includes("fitness")) return aiResponses["Suggest a workout"];
  if (lower.includes("analyz") || lower.includes("productivity") || lower.includes("score")) return aiResponses["Analyze my productivity"];
  if (lower.includes("focus") || lower.includes("priority") || lower.includes("should")) return aiResponses["What should I focus on?"];
  return `Great question! Based on your profile and recent activity, here's my suggestion:

Looking at your current tasks and habits, I recommend focusing on **deep work** during your peak morning hours. You have several high-priority items that would benefit from uninterrupted focus time.

Would you like me to:
- 📋 **Reorganize your daily plan** to accommodate this?
- 🎯 **Break down a large task** into smaller steps?
- 📊 **Analyze your productivity patterns** in more detail?`;
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    { id: "1", role: "assistant", content: "Hello! I'm your AI productivity assistant. I can help you plan your day, build habits, and stay focused. How can I help you today?", timestamp: new Date() },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSubmit = async (e?: React.FormEvent) => {
    e?.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    setTimeout(() => {
      const response = generateResponse(input);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  const handleQuickPrompt = (prompt: string) => {
    setInput(prompt);
    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: prompt,
      timestamp: new Date(),
    };
    setMessages((prev) => [...prev, userMessage]);
    setIsLoading(true);

    setTimeout(() => {
      const response = generateResponse(prompt);
      const aiMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: response,
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, aiMessage]);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="h-[calc(100vh-8rem)] flex animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="w-80 mr-6 flex flex-col gap-4">
        <Button className="w-full h-12 rounded-2xl shadow-lg shadow-primary/25">
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>

        <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">Recent Conversations</div>
        <div className="flex-1 space-y-2 overflow-y-auto">
          {conversations.map((conv) => (
            <div key={conv.id} className={`p-4 rounded-2xl cursor-pointer transition-all ${conv.active ? 'glass shadow-md' : 'hover:bg-black/5 dark:hover:bg-white/5'}`}>
              <div className="flex items-center space-x-3 mb-2">
                <MessageSquare className="w-4 h-4 text-primary" />
                <span className="font-semibold text-sm">{conv.title}</span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">{conv.preview}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          <div className="text-xs font-medium text-muted-foreground uppercase tracking-wider px-1">Quick Actions</div>
          {quickPrompts.map((prompt) => (
            <button
              key={prompt.label}
              onClick={() => handleQuickPrompt(prompt.label)}
              className="w-full flex items-center space-x-3 px-4 py-3 rounded-2xl text-sm hover:bg-black/5 dark:hover:bg-white/5 transition-colors text-left"
            >
              <prompt.icon className="w-4 h-4 text-primary" />
              <span>{prompt.label}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 glass rounded-[2rem] flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg) => (
            <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
              <div className={`flex items-start space-x-3 max-w-[80%] ${msg.role === "user" ? "flex-row-reverse space-x-reverse" : ""}`}>
                <Avatar className={`w-9 h-9 ${msg.role === "assistant" ? "bg-primary/10" : "bg-accent"}`}>
                  <AvatarFallback>
                    {msg.role === "assistant" ? <Bot className="w-5 h-5 text-primary" /> : <User className="w-5 h-5" />}
                  </AvatarFallback>
                </Avatar>
                <div className={`rounded-2xl px-5 py-3 text-sm leading-relaxed ${msg.role === "user" ? "bg-primary text-primary-foreground shadow-lg shadow-primary/25" : "glass"}`}>
                  <div className="whitespace-pre-wrap">{msg.content}</div>
                </div>
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start">
              <div className="flex items-start space-x-3 max-w-[80%]">
                <Avatar className="w-9 h-9 bg-primary/10">
                  <AvatarFallback><Bot className="w-5 h-5 text-primary" /></AvatarFallback>
                </Avatar>
                <div className="glass rounded-2xl px-5 py-3">
                  <div className="flex space-x-2">
                    <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-2 h-2 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-border/50">
          <form onSubmit={handleSubmit} className="flex items-center space-x-3">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about your productivity..."
              className="h-12 rounded-2xl bg-background/50 border-border/50 flex-1"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" className="w-12 h-12 rounded-2xl shadow-lg shadow-primary/25" disabled={isLoading || !input.trim()}>
              <Send className="w-5 h-5" />
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
