import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SwapMeHome",
  description: "Estimate what your current home could realistically move you into."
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
