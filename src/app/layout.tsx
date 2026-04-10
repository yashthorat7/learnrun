import type { Metadata } from "next";
import { Mulish } from "next/font/google";
import Link from "next/link";
import "./globals.css";

const mulish = Mulish({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "LearnRun",
  description: "Accelerate your learning journey.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className={`${mulish.className} h-full antialiased`}>
        <div className="flex h-screen w-full flex-col items-center overflow-hidden">
          <nav className="fixed top-4 z-50 hidden w-[calc(100%-2rem)] max-w-7xl items-center justify-between rounded-3xl border border-gray-300 bg-white p-2 md:flex">
            <Link
              href="/"
              className="ml-2 flex cursor-default items-center px-4 py-2 font-semibold tracking-tight transition-colors hover:text-gray-600">
              LearnRun
            </Link>
            <div className="flex gap-2">
              <Link
                href="/"
                className="flex cursor-default items-center px-6 py-2 text-sm text-gray-500 transition-colors hover:text-gray-900">
                Home
              </Link>
              <Link
                href="/workspace"
                className="flex cursor-default items-center px-6 py-2 text-sm text-gray-500 transition-colors hover:text-gray-900">
                Explore
              </Link>
              <Link
                href="#"
                className="flex cursor-default items-center px-6 py-2 text-sm text-gray-500 transition-colors hover:text-gray-900">
                About
              </Link>
            </div>
            <button className="cursor-default rounded-2xl bg-black px-6 py-2 text-sm font-medium text-white transition-colors hover:bg-gray-900">
              Login
            </button>
          </nav>
          {children}
        </div>
      </body>
    </html>
  );
}
