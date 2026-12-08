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
  title: profile.siteTitle,
  description:
    `Portafolio de ${profile.fullName}, desarrollador Full Stack en ${profile.location}.`,
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="es" className={`${geistSans.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col">
        {children}
        <CursorFollower />
      </body>
    </html>
  );
}
