import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { ToastProvider, ContextMenuProvider } from "@/components/ui";
import { AuthProvider } from "@/components/auth/Provider";
import { StoreProvider } from "@/providers/store-provider";
const mulish = Mulish({ subsets: ["latin"], display: "swap" });
export const metadata: Metadata = {
  title: "LearnRun",
  description: "Accelerate your learning journey.",
  icons: {
    icon: "/icon.png",
  },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="h-full">
      <body className={`${mulish.className} h-full antialiased`}>
        <ToastProvider>
          <ContextMenuProvider>
            <StoreProvider>
              <AuthProvider>
                <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-white p-4 md:hidden">
                  <p className="text-base text-zinc-600">learnrun is made for wider screens</p>
                </div>
                {children}
              </AuthProvider>
            </StoreProvider>
          </ContextMenuProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
