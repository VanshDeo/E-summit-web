import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";
import { LenisProvider } from "@/components/lenis-provider";

export const metadata: Metadata = {
  title: "KGC eSummit — Apex of Audacity",
  description: "A KGC entrepreneurship summit for people who dare to build what comes next.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <LenisProvider>{children}</LenisProvider>
      </body>
    </html>
  );
}
