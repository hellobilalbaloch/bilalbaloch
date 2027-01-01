import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import Navbar from "./components/navbar";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Bilal Baloch — Under Development",
  description:
    "Temporarily under active development due to UI/layout issues, technical fixes, and a broken API in recent updates.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${jakartaSans.className} min-h-screen bg-[#faf9f6] text-[#13221F] antialiased`}>
        <Navbar />
        <div className="border-b border-[#13221F]/10 bg-[#13221F]/[0.03] px-6 py-2.5 text-center text-xs text-[#13221F]/70">
          Site is currently under development — rebuilding UI and resolving API issues from recent updates.
        </div>
        {children}
      </body>
    </html>
  );
}