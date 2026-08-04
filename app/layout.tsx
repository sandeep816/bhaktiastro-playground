import type { Metadata } from "next";

import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "BhaktiAstro Playground",
  description: "Visual development environment for BhaktiAstro Engine",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
