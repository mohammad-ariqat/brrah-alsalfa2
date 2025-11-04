import type { Metadata } from "next";
import { Cairo } from "next/font/google";
import "./globals.css";
import { GameProvider } from "@/context/GameContext";

const cairo = Cairo({
  variable: "--font-cairo",
  subsets: ["latin", "arabic"],
});

export const metadata: Metadata = {
  title: "برّة السلفة - Barrah Alsalfah",
  description: "لعبة اجتماعية ممتعة - A fun social deduction game",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ar">
      <body className={`${cairo.variable} antialiased font-sans`}>
        <GameProvider>
          {children}
        </GameProvider>
      </body>
    </html>
  );
}
