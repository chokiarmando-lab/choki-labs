import type { Metadata } from "next";
import "./globals.css";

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
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}