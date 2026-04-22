import type { Metadata } from "next";
import { Cormorant_Garamond, Inter } from "next/font/google";
import "./globals.css";
import { Toaster } from "sonner";
import AuthProvider from "@/providers/auth-provider";
<<<<<<< Updated upstream
=======
import { ThemeProvider } from "@/providers/theme-provider";
>>>>>>> Stashed changes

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
<<<<<<< Updated upstream
    <html lang="en">
      <body
        className={`${inter.variable} ${cormorantGaramond.variable} antialiased`}
        style={{ background: '#000000', margin: 0, padding: 0 }}
      >
        <AuthProvider>
            {/* Global SVG Noise Overlay */}
            <svg 
              className="pointer-events-none fixed isolate z-[99999] opacity-[0.035] mix-blend-overlay w-full h-full"
              aria-hidden="true"
            >
              <filter id="global-noise">
                <feTurbulence type="fractalNoise" baseFrequency="0.8" numOctaves="4" stitchTiles="stitch" />
              </filter>
              <rect width="100%" height="100%" filter="url(#global-noise)" />
            </svg>
            
            {/* 
              NO min-h-screen here — let each page control its own height.
              NO space-y — the hero has its own internal spacing.
              NO bg — hero sets its own bg-black.
            */}
            <main>
              {children}
            </main>

            <Toaster position="top-center" richColors />

        </AuthProvider>
=======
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
>>>>>>> Stashed changes
      </body>
    </html>
  );
}
