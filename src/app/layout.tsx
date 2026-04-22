import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
// @ts-expect-error Global CSS import is handled by Next.js
import "./globals.css";
import { Toaster } from "sonner";
import AuthProvider from "@/providers/auth-provider";
import { ThemeProvider } from "@/providers/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "optional",
});

const cormorantGaramond = Cormorant_Garamond({
  variable: "--font-cormorant-garamond",
  subsets: ["latin"],
  display: "optional",
});

export const metadata: Metadata = {
  title: "Unfold — Your Career Starts Here",
  description:
    "Unfold connects university students with real companies through micro-internships guided by mentors, built on real tasks, and designed to prepare you for the professional world.",
  icons: {
    icon: "/favicon.svg",
  },
};

export type RootLayoutProps = {
  children: React.ReactNode;
};

export default function RootLayout({ children }: Readonly<RootLayoutProps>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${cormorantGaramond.variable} antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          storageKey="unfold-theme"
          disableTransitionOnChange={false}
        >
          <AuthProvider>
            {children}
            <Toaster position="top-center" richColors />
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
