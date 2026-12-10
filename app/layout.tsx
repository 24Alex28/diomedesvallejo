import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
export const metadata: Metadata = {
  title: "Diomedes Vallejo",
  description: "Full Stack Developer portfolio of Diomedes Vallejo: web applications built with Next.js, React, Spring Boot and PostgreSQL.",
   verification: {
    google: "3qdW_tW_8VE13q0GOD0zkU2o0CNWev-JIYy4grJZHec", 
  },
};

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});



export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head/>
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}
