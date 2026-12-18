import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Xela Castro | Portfolio",
  description: "Portfolio website of Xela Castro",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
