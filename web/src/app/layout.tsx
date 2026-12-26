import type { Metadata } from "next";
import "./globals.css";
import {
  Bricolage_Grotesque,
  Source_Sans_3,
  JetBrains_Mono,
} from "next/font/google";
import Header from "../components/layout/Header";
import { cn } from "@/lib/utils";

const heading = Bricolage_Grotesque({
  variable: "--font-heading-src",
  subsets: ["latin"],
});

const body = Source_Sans_3({
  variable: "--font-body-src",
  subsets: ["latin"],
});

const mono = JetBrains_Mono({
  variable: "--font-mono-src",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Choki Labs",
  description:
    "Personal portfolio and experimentation platform for data science, machine learning, and financial analysis.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={cn(heading.variable, body.variable, mono.variable)}
    >
      <body className="bg-background text-foreground font-sans antialiased">
        <Header />
        {children}
      </body>
    </html>
  );
}
