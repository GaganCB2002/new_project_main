"use client";

import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Bot, Sparkles, AlertTriangle } from "lucide-react";

export function AgentEar() {
  const [isListening, setIsListening] = useState(false);

  useEffect(() => {
    // Polling function for the Ear Agent
    const pollEarAgent = async () => {
      try {
        setIsListening(true);
        const res = await fetch("/api/ai/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ userId: "demo-user" }), // Hardcoded for demo
        });
        
        if (!res.ok) throw new Error("Agent failed");
        
        const data = await res.json();
        
        if (data.message && data.message.trim() !== "All good" && data.message.length > 5) {
          // Push notification based on type
          toast.custom((t) => (
            <div className={`p-4 rounded-xl border flex items-start gap-4 shadow-xl ${
              data.type === 'warning' ? 'bg-amber-500/10 border-amber-500/50 text-amber-500' :
              data.type === 'success' ? 'bg-emerald-500/10 border-emerald-500/50 text-emerald-500' :
              'bg-primary/10 border-primary/50 text-primary'
            }`}>
              <div className="mt-1">
                {data.type === 'warning' ? <AlertTriangle className="w-5 h-5" /> :
                 data.type === 'success' ? <Sparkles className="w-5 h-5" /> :
                 <Bot className="w-5 h-5" />}
              </div>
              <div>
                <h4 className="font-bold text-sm mb-1 text-foreground">Ear Agent Analysis</h4>
                <p className="text-sm text-muted-foreground">{data.message}</p>
              </div>
            </div>
          ), { duration: 8000 });
        }
      } catch {
        // Silently ignore polling errors
      } finally {
        setIsListening(false);
      }
    };

    // Poll every 3 minutes
    const interval = setInterval(pollEarAgent, 180000);
    
    // Initial poll after 10 seconds of app load
    const initialTimer = setTimeout(pollEarAgent, 10000);

    return () => {
      clearInterval(interval);
      clearTimeout(initialTimer);
    };
  }, []);

  return null; // The Ear Agent is invisible
}
