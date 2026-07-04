"use client";

import type { ReactNode } from "react";

export function TextHover({ children, className = "" }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-block transition-all duration-300 ease-out cursor-default bg-[length:200%_200%] bg-gradient-to-r from-foreground via-primary to-foreground bg-clip-text text-transparent hover:from-primary hover:via-accent hover:to-primary hover:scale-[1.02] ${className}`}
      style={{
        backgroundPosition: "0% 50%",
        transition: "background-position 0.6s ease, transform 0.3s ease",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundPosition = "100% 50%";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLElement).style.backgroundPosition = "0% 50%";
      }}
    >
      {children}
    </span>
  );
}
