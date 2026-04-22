import Navbar from "./_components/navbar";
import UnfoldFooter from "./_components/footer";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="dark min-h-screen bg-marketing-bg text-marketing-text">
      <Navbar />
      <main>{children}</main>
      <UnfoldFooter />
    </div>
  );
}
