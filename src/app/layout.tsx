import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Navbar from "./_components/common/navbar";
import UnfoldFooter from "./_components/common/footer";
import { Toaster } from "sonner";
import AuthProvider from "@/providers/auth-provider";
import CartContextProvider from "@/providers/cart-Provider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Unfold — Your Career Starts Here",
  description:
    "Unfold connects university students with real companies through micro-internships guided by mentors, built on real tasks, and designed to prepare you for the professional world.",
};

export type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        style={{ background: '#000000', margin: 0, padding: 0 }}
      >
        <AuthProvider>
          <CartContextProvider>

            {/* Sticky navbar — sits above everything */}
            <Navbar />

            {/* 
              NO min-h-screen here — let each page control its own height.
              NO space-y — the hero has its own internal spacing.
              NO bg — hero sets its own bg-black.
            */}
            <main>
              {children}
            </main>

            <Toaster position="top-center" richColors />

            <UnfoldFooter />

          </CartContextProvider>
        </AuthProvider>
      </body>
    </html>
  );
}