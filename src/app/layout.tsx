import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "eav kivumu - Business & Trade Directory",
  description: "Your trusted directory for SOD, BDC, PWC, Animal Health, Accounting, O-Level, and AGR businesses in Rwanda",
  keywords: "business directory, trade, SOD, BDC, PWC, Animal Health, Accounting, O-Level, AGR, Rwanda",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
      </body>
    </html>
  );
}
