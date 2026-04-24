import Navbar from "./_components/navbar";
import UnfoldFooter from "./_components/footer";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div
      data-marketing-shell
      className="dark relative flex flex-col min-h-dvh min-h-screen text-marketing-text"
    >
      {/* Viewport-fixed marketing canvas behind all in-flow content (incl. sticky navbar). */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        aria-hidden="true"
        style={{
          backgroundColor: "var(--marketing-bg)",
          backgroundImage: [
            "radial-gradient(1200px 900px at 50% -12%, rgba(124,34,255,0.26) 0%, rgba(124,34,255,0.10) 28%, transparent 62%)",
            "radial-gradient(900px 650px at 15% 18%, rgba(6,182,212,0.10) 0%, transparent 58%)",
            "radial-gradient(900px 650px at 85% 20%, rgba(124,34,255,0.08) 0%, transparent 58%)",
            "linear-gradient(180deg, var(--marketing-bg) 0%, var(--marketing-bg) 100%)",
          ].join(", "),
          backgroundRepeat: "no-repeat",
          backgroundSize: "100% 100%, 100% 100%, 100% 100%, 100% 100%",
        }}
      />

      {/* Sticky Navbar mounted first in the flow */}
      <Navbar />

      <div className="relative z-10 flex-1 flex flex-col -mt-[64px]">
        <div className="overflow-x-clip flex-1 flex flex-col">
          <main className="flex-1 flex flex-col">{children}</main>
          <UnfoldFooter />
        </div>
      </div>
    </div>
  );
}
