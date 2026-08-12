import type { Metadata } from "next";
import { Fredoka, Space_Grotesk } from "next/font/google";
import "./globals.css";

const fredoka = Fredoka({
  variable: "--font-fredoka",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: "FLUMY — Pink City Multi-Color Pulse",
  description: "Bubbly local pulse platform for Jaipur, JECRC and Jagatpura.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${fredoka.variable} ${spaceGrotesk.variable}`}>
      <body className="font-sans bg-[#C2CFB8] text-[#1C1E22] antialiased min-h-screen">
        {children}
      </body>
    </html>
  );
}
