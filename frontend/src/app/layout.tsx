import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import { AppProviders } from "../providers/AppProviders";
import Providers from "../components/provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "anime watching app",
  description: "watch anime from anywhere",
};

export default function RootLayout({

  children,
}: Readonly<{
  children: React.ReactNode;
}>)
{
  
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}>
         <AppProviders>   
           <Providers>
       {children}
       </Providers>
        </AppProviders>
        <Toaster position="top-right" />
      </body>
    </html>
  );
}


