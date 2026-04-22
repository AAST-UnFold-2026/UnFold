import Navbar from "@/components/common/navbar";
import UnfoldFooter from "@/components/common/footer";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <UnfoldFooter />
    </>
  );
}
