import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Tech store",
  description: "Premium futuristic workspace products",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}