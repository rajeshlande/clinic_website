import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OPD Clinic Websites — India",
  description:
    "Launch a beautiful, compliant OPD clinic website in minutes. 10 designs, online appointment booking, multilingual, Maharashtra CE Act 2026 ready.",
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
