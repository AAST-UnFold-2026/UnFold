import MarketingNavbar from "./_components/marketing-navbar";
import MarketingFooter from "./_components/marketing-footer";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div data-marketing-shell className="dark min-h-screen bg-marketing-bg text-marketing-text">
      <MarketingNavbar />
      <main>{children}</main>
      <MarketingFooter />
    </div>
  );
}
