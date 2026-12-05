
import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./Component/Navbar";

export const metadata: Metadata = {
  title: "SafeSpace",
  description: "A safe space to report violence and seek support.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        <Navbar />
        {children}
      </body>
    </html>
  );
}
