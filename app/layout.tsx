import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { WelcomeLayer } from "@/app/components/WelcomeSplash";
import "./globals.css";
import Navbar from "./components/navbar";

const jakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

export const metadata: Metadata = {
  title: "Bilal Baloch",
  description: "Personal site, profile , and recommendations.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${jakartaSans.className} bg-[#faf9f6] text-[#13221F]`}>
        <Navbar/>
        <WelcomeLayer durationMs={4500} showOnFirstLoad={false} />
        {children}
      </body>
    </html>
  );
}