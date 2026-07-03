import * as React from "react";
import { GlassSidebar } from "./GlassSidebar";
import { TopBar } from "./TopBar";

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-background text-foreground flex">
      <GlassSidebar />
      <main className="flex-1 flex flex-col ml-[17rem] min-h-screen">
        <TopBar />
        <div className="flex-1 p-8 pb-24 overflow-x-hidden">
          {children}
        </div>
      </main>
    </div>
  );
}
