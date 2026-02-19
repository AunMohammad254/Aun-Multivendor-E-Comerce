import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";


const poppinsFont = Poppins({
  subsets: ["latin"],
  weight: "500"
});

export const metadata: Metadata = {
  title: "Aun Multivendor E-Commerce",
  description: "Aun Multivendor E-Commerce Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${poppinsFont.className} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
