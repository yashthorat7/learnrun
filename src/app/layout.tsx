import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import "./globals.css";
import { Sidebar } from "@/components/sidebar";
import { ToastProvider, ContextMenuProvider } from "@/components/ui";
import { AuthProvider } from "@/components/auth/provider";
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
              <AuthProvider>{children}</AuthProvider>
            </StoreProvider>
          </ContextMenuProvider>
        </ToastProvider>
      </body>
    </html>
  );
}
