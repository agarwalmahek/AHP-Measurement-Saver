import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aakarshan Home Plus – Measurement Saver",
  description: "Save and manage curtain/blind measurement data for Aakarshan Home Plus clients.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-cream font-lato">
        {children}
      </body>
    </html>
  );
}
