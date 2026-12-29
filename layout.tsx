import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Luna Library — Galaxy Pastel",
  description: "Một góc thư viện nhỏ giữa dải ngân hà pastel.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="vi">
      <body>{children}</body>
    </html>
  );
}
