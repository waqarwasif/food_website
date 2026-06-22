import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Foodwagon - Exceptional Food. Delivered Faster.",
  description: "Order from top-rated restaurants near you with live tracking and lightning-fast delivery.",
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
