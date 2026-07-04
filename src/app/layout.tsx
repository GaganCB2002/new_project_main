import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/layout/ThemeProvider";
import { Toaster } from "@/components/ui/sonner";
import { AlarmProvider } from "@/components/providers/AlarmProvider";
import { AgentEar } from "@/components/ai/AgentEar";
import { SmoothScrollProvider } from "@/components/providers/SmoothScrollProvider";
import { ThreeCanvasProvider } from "@/components/providers/ThreeCanvasProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LifeOS AI - Premium Life Operating System",
  description: "An intelligent personal assistant that plans, manages, and improves your productivity. A futuristic 3D experience.",
  manifest: "/manifest.json",
  themeColor: "#000000",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "LifeOS",
  },
  openGraph: {
    title: "LifeOS AI - Premium Life Operating System",
    description: "An intelligent personal assistant that plans, manages, and improves your productivity. A futuristic 3D experience.",
    url: "https://lifeos.com",
    siteName: "LifeOS AI",
    images: [
      {
        url: "https://lifeos.com/og-image.jpg", // placeholder
        width: 1200,
        height: 630,
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${geistSans.variable} ${geistMono.variable} font-sans antialiased`} suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          forcedTheme="dark"
          disableTransitionOnChange
        >
          <SmoothScrollProvider>
            <ThreeCanvasProvider>
              <AlarmProvider>

                {children}
                <Toaster position="top-right" />
                <AgentEar />
              </AlarmProvider>
            </ThreeCanvasProvider>
          </SmoothScrollProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
