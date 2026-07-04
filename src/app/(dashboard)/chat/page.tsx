"use client";

import { useRef, useEffect, useState } from "react";
import { useChat } from "@ai-sdk/react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Send, Bot, User, Sparkles, Zap, Target, TrendingUp, Plus, Loader2 } from "lucide-react";
import { TiltCard } from "@/components/landing/MicroInteractions";

import type { UIMessage } from "ai";

const quickPrompts = [
  { icon: Sparkles, label: "What should I focus on today?" },
  { icon: Target, label: "Help me break down my biggest task." },
  { icon: TrendingUp, label: "Analyze my productivity today." },
  { icon: Zap, label: "Give me a 5-minute action plan." },
];

export default function ChatPage() {
  const [input, setInput] = useState("");
  const { messages, status, sendMessage } = useChat({
    messages: [
      {
        id: "1",
        role: "assistant",
        parts: [{ type: "text", text: "Hello! I'm your LifeOS Ear Agent. I can proactively monitor your tasks and habits, and help you plan your day. What can I do for you?" }],
      },
    ] as UIMessage[],
  });
  const isLoading = status === "submitted" || status === "streaming";

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInput(e.target.value);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;
    sendMessage({ text: input });
    setInput("");
  };

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleQuickPrompt = (prompt: string) => {
    sendMessage({ text: prompt });
  };

  return (
    <div className="flex h-[calc(100vh-10rem)] gap-6">
      <div className="w-64 shrink-0 flex flex-col gap-4">
        <Button className="w-full">
          <Plus className="w-4 h-4 mr-2" />
          New Chat
        </Button>

        <div className="space-y-2">
          <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Quick Actions</p>
          {quickPrompts.map((prompt) => {
            const Icon = prompt.icon;
            return (
              <button
                key={prompt.label}
                onClick={() => handleQuickPrompt(prompt.label)}
                className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm hover:bg-muted/50 transition-colors text-left"
              >
                <Icon className="w-4 h-4 text-primary shrink-0" />
                <span>{prompt.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      <TiltCard className="flex-1 rounded-lg border border-border/50 bg-card flex flex-col overflow-hidden">
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {messages.map((m) => {
            const textParts = m.parts?.filter((p: any) => p.type === "text") || [];
            return (
              <div
                key={m.id}
                className={`flex gap-3 max-w-[80%] ${
                  m.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                }`}
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-1 ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted text-foreground"
                  }`}
                >
                  {m.role === "user" ? <User className="w-4 h-4" /> : <Bot className="w-4 h-4" />}
                </div>
                <div
                  className={`rounded-2xl p-4 text-sm leading-relaxed ${
                    m.role === "user"
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border shadow-sm text-card-foreground"
                  }`}
                >
                  {textParts.map((p: any, i: number) => (
                    <div key={i}>{p.text}</div>
                  ))}
                  {(m as any).toolInvocations?.map((invocation: any) => (
                    <div key={invocation.toolCallId} className="flex items-center gap-2 text-xs text-muted-foreground bg-muted/30 px-3 py-1.5 rounded-lg mt-2">
                      {"result" in invocation ? (
                        <>
                          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                          <span>Used <strong>{invocation.toolName}</strong></span>
                        </>
                      ) : (
                        <>
                          <Loader2 className="w-3 h-3 animate-spin" />
                          <span>Using <strong>{invocation.toolName}</strong>...</span>
                        </>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
          {isLoading && messages[messages.length - 1]?.role !== "assistant" && (
            <div className="flex justify-start">
              <div className="flex items-start gap-3 max-w-[75%]">
                <div className="w-8 h-8 rounded-lg bg-primary/10 flex items-center justify-center shrink-0">
                  <Bot className="w-4 h-4 text-primary" />
                </div>
                <div className="rounded-lg border border-border/30 bg-muted/50 px-4 py-2.5">
                  <div className="flex gap-1.5">
                    <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                    <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                    <div className="w-1.5 h-1.5 bg-primary/40 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                  </div>
                </div>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-border/50">
          <form onSubmit={handleSubmit} className="flex items-center gap-3">
            <Input
              value={input}
              onChange={handleInputChange}
              placeholder="Ask the Ear Agent..."
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || !input.trim()}>
              <Send className="w-4 h-4" />
            </Button>
          </form>
        </div>
      </TiltCard>
    </div>
  );
}
