import type { Metadata } from "next";
import { Orbitron, Poppins } from "next/font/google";
import "./globals.css";

import Navbar from "@/components/Navbar";

const orbitron = Orbitron({
  subsets: ["latin"],
  variable: "--font-orbitron",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-poppins",
});

export const metadata: Metadata = {
  title: "IPL Auction Arena",
  description: "Premium IPL Auction Platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (

    <html lang="en">

      <body
        className={`
          ${orbitron.variable}
          ${poppins.variable}
          bg-black
          text-white
          overflow-x-hidden
        `}
      >

        {/* GLOBAL NAVBAR */}
        <Navbar />

        {/* GLOBAL PAGE CONTAINER */}
        <main className="pt-24 px-4 md:px-6 lg:px-8 max-w-[1600px] mx-auto min-h-screen">

          {children}

        </main>

      </body>

    </html>

  );
}