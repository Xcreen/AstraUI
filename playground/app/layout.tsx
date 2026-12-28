import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "AstraUI playground",
  description: "Preview of the AstraUI package during development.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.className} antialiased`}>
      <body className="bg-content text-content-text">{children}</body>
    </html>
  );
}
