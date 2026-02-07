import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Dealership Management System",
  description: "Streamline your used car dealership operations",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
