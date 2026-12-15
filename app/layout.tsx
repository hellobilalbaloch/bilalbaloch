import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { Navbar } from "@/app/components/navbar";
import "./globals.css";
import WelcomeLayer from "./components/WelcomeSplash";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Bilal Baloch ",
  description: "Web development, mathematics, and physics projects.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={`${inter.className} bg-[#FAF9F6] text-stone-900 antialiased`}>
        <Navbar />
        <WelcomeLayer durationMs={4500} showOnFirstLoad={true} />
        <main>{children}</main>
      </body>
    </html>
  );
}