import type { Metadata } from "next";
import MarketingNavbar from "./_components/marketing-navbar";
import MarketingFooter from "./_components/marketing-footer";
import CustomCursor from "./_components/custom-cursor";

export const metadata: Metadata = {
  title: "UnFold — Your career, unfolded.",
  description:
    "The student marketplace built for students who want real work and companies who want real students. No noise. No middlemen.",
  openGraph: {
    title: "UnFold — Your career, unfolded.",
    description:
      "The student marketplace built for students who want real work and companies who want real students.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "UnFold — Your career, unfolded.",
      },
    ],
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "UnFold — Your career, unfolded.",
    images: ["/og-image.png"],
  },
};

function GrainOverlay() {
  return (
    <div
      aria-hidden="true"
      className="grain-overlay"
    />
  );
}

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-marketing-shell className="dark min-h-screen bg-marketing-bg text-marketing-text">
      <CustomCursor />
      <GrainOverlay />
      <MarketingNavbar />
      <main>{children}</main>
      <MarketingFooter />
    </div>
  );
}
