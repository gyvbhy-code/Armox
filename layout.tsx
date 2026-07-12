import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Armox Rep Portal",
  description: "Pharmacy order tracking for Armox pharmaceutical representatives.",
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
