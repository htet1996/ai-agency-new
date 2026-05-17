import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import { LangProvider } from "@/contexts/language";
import Navbar from "@/components/layout/navbar";
import Footer from "@/components/layout/footer";
import Cursor from "@/components/ui/cursor";
import ErrorBoundary from "@/components/ui/error-boundary";
import GoogleAnalytics from "@/components/analytics/google-analytics";
import ChatWidget from "@/components/ai/chat-widget";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: { default: "AI Agency — AI-Powered Digital Agency", template: "%s | AI Agency" },
  description: "We deliver websites, automation workflows, and AI bots powered by Claude AI. Fast, affordable, bilingual.",
  keywords: ["AI agency", "website development", "automation", "AI bot", "Myanmar", "Next.js", "Claude AI"],
  openGraph: {
    title: "AI Agency — AI-Powered Digital Agency",
    description: "Websites, automation, and AI bots — powered by Claude AI.",
    type: "website",
    locale: "en_US",
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} antialiased bg-[#05091a] text-slate-200`}>
        <GoogleAnalytics />
        <LangProvider>
          <Cursor />
          <Navbar />
          <ErrorBoundary name="main">
            <main className="pt-16 min-h-screen">{children}</main>
          </ErrorBoundary>
          <Footer />
          <ErrorBoundary name="chat">
            <ChatWidget />
          </ErrorBoundary>
        </LangProvider>
      </body>
    </html>
  );
}
