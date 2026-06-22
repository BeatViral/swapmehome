import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwapMeHome",
  description: "Home move options engine that shows what your current home could turn into."
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-AU">
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
