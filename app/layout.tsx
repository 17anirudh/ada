import type { Metadata } from "next";
import { Geist_Mono, Noto_Sans, Trocchi } from "next/font/google";
import "./globals.css";
import type { ReactNode } from "react";
import Header from "@/components/header";

const headingFont = Trocchi({ weight: "400" ,variable:'--font-heading'});
const bodyFont = Noto_Sans({subsets:['latin'],variable:'--font-sans'});
const monoFont = Geist_Mono({ variable: "--font-mono", subsets: ["latin"] });

export const metadata: Metadata = {
  title: "ADA",
  description: "Aeronautical Development Agency (ADA) is a Society under the Department of DRDO, Ministry of Defence and GoI.",
  icons: [
    {
      url: "/logo.webp",
      sizes: "429x429",
      type: "image/webp",
    }
  ]
};

type Props = { children: ReactNode }

export default function RootLayout({ children }: Readonly<Props>) {
  return (
    <html lang="en" className={`antialiased ${monoFont.variable} ${bodyFont.variable} ${headingFont.variable}`}>
      <body className="min-h-screen w-screen overflow-x-hidden flex flex-col gap-7 relative">
        <Header />
        {children}
      </body>
    </html>
  );
}
