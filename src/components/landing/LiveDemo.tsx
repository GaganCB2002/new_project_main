"use client";

import { useState } from "react";
import { useChat } from "@ai-sdk/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Bot, User, Sparkles } from "lucide-react";
import { TiltCard, GlassPanel } from "@/components/landing/MicroInteractions";
import type { UIMessage } from "ai";

export function LiveDemo() {
  const [input, setInput] = useState("");
  const { messages, status, sendMessage } = useChat({
    messages: [
      {
        id: "1",
        role: "assistant",
        parts: [{ type: "text", text: "Hey! Try me out. Ask me to plan your day or check your schedule." }],
      },
    ] as UIMessage[],
  });

  const isLoading = status === "submitted" || status === "streaming";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  };

  return (
    <TiltCard className="w-full max-w-lg mx-auto shadow-2xl">
      <GlassPanel className="p-0 overflow-hidden flex flex-col h-[400px]">
        <div className="bg-primary/5 border-b border-border/20 p-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-semibold">Live Ear Agent Demo</span>
          </div>
          <div className="flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-background/40">
          {messages.map((m) => {
            const textParts = m.parts?.filter((p: any) => p.type === "text") || [];
            return (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[85%] ${
                  m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                <div
                  className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {m.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                </div>
                <div
                  className={`rounded-2xl p-3 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border/20 text-foreground shadow-sm"
                  }`}
                >
                  {textParts.map((part: any, i: number) => (
                    <span key={i}>{part.text}</span>
                  ))}
                </div>
              </div>
            );
          })}
          {isLoading && (
            <div className="flex gap-3 max-w-[85%] mr-auto">
              <div className="w-7 h-7 rounded-full bg-muted flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="w-3.5 h-3.5" />
              </div>
              <div className="rounded-2xl p-3 bg-card border border-border/20 shadow-sm flex gap-1 items-center">
                <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce" />
                <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-muted-foreground/50 rounded-full animate-bounce [animation-delay:-0.3s]" />
              </div>
            </div>
          )}
        </div>

        <div className="p-3 border-t border-border/20 bg-background/60 backdrop-blur-md">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask for a 5-minute action plan..."
              className="flex-1 bg-background/50 border-border/50 text-sm focus-visible:ring-1"
              disabled={isLoading}
            />
            <Button type="submit" size="sm" disabled={isLoading || !input.trim()}>
              Send
            </Button>
          </form>
        </div>
      </GlassPanel>
    </TiltCard>
  );
}
