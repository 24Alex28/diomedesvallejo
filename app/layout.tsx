import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Diomedes Vallejo | Full stack developer",
  description: "Full stack developer Diomedes Vallejo builds web systems for Claro, ISFODOSU and Milett with Next.js, React, Spring Boot and PostgreSQL.",
  verification: {
    google: "3qdW_tW_8VE13q0GOD0zkU2o0CNWev-JIYy4grJZHec",
  },
  openGraph: {
    title: "Diomedes Vallejo | Full stack developer",
    description: "Ideas into software that people use.",
    images: ["/heroImage.jpeg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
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
