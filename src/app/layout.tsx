import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";

const mulish = Mulish({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "LearnRun",
  description: "Accelerate your learning journey.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${mulish.className} h-full antialiased`}>
        <div className="relative flex h-screen w-screen bg-neutral-100 p-3">
          <Sidebar />
          <main className="relative ml-[72px] flex flex-1 flex-col overflow-hidden rounded-3xl">{children}</main>
        </div>
      </body>
    </html>
  );
}
