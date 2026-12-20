import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { CursorFollower } from "@/components/CursorFollower";
import { profile } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profile.fullName} | Full Stack Developer`,
  description:
    `Portfolio of ${profile.fullName}, Full Stack Developer in ${profile.location}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-theme="dark" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <CursorFollower />
      </body>
    </html>
  );
}
