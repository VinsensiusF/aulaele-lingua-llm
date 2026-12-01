import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Link from "next/link";
import Header from "@/components/Header";
import "./globals.css";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AulaELE: free Spanish course A1-A2 and DELE prep",
  description: "Learn Spanish for free from A1 to A2 with grammar drills, reading, AI writing feedback and voice conversations.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${geistSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        <Header />
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8">{children}</main>
        <footer className="border-t border-line py-6 text-center text-xs text-muted">
          Free and open. Syllabus inspired by the A1-A2 Spanish curriculum; all lessons are original. ·{" "}
          <Link href="/privacy" className="underline">Privacy</Link>
        </footer>
      </body>
    </html>
  );
}
