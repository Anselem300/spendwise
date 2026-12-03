import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

// This is the RootLayout component that wraps the entire application. 
// It sets up the HTML structure, applies global styles, and includes metadata for the application. 
// The layout uses custom fonts from Google Fonts (Geist Sans and Geist Mono) and ensures that 
// the body takes up the full height of the viewport.

export const metadata: Metadata = {
  title: "SpendWise | Personal Expense Tracker",
  description:
    "Manage your income, track expenses, and understand your financial activities with SpendWise.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
