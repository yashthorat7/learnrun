import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { ToastProvider } from "@/lib/toast";
import { AuthProvider } from "@/lib/auth";
import { StoreProvider } from "@/lib/use-store";

const mulish = Mulish({ subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  title: "LearnRun",
  description: "Accelerate your learning journey.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${mulish.className} h-full antialiased`}>
        <ToastProvider>
          <StoreProvider>
            <AuthProvider>
              <div className="relative flex h-screen w-screen bg-neutral-100 p-3">
                <Sidebar />
                <main className="scrollbar-hide relative ml-16 flex flex-1 flex-col overflow-y-auto rounded-2xl md:ml-[72px]">
                  {children}
                </main>
              </div>
            </AuthProvider>
          </StoreProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
