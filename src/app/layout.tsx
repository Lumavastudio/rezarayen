import type { Metadata } from "next";
import "./globals.css";
import { Inter } from "next/font/google";
import { ModeProvider } from "../context/ModeContext";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
});

export const metadata: Metadata = {
  title: "Reza Rayen",
  description: "Visual experiences shaped by motion and sound",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <ModeProvider>
          {children}
        </ModeProvider>
      </body>
    </html>
  );
}
