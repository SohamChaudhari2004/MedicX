import "./globals.css";
import type { Metadata } from "next";
import { Inter } from "next/font/google";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Health AI Assistant - Your Personal Medical Companion",
  description:
    "Advanced AI-powered health assistant for managing prescriptions, medical history, and getting personalized health insights.",
  keywords: [
    "health",
    "AI",
    "medical",
    "prescription",
    "healthcare",
    "assistant",
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <body className={inter.className}>
        <div className="min-h-screen bg-background">{children}</div>
      </body>
    </html>
  );
}
