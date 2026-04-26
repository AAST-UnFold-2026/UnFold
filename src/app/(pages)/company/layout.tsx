import CompanyNavbar from "./_components/company-navbar";
import CompanyFooter from "./_components/company-footer";

export default function CompanyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex flex-1 min-w-0 flex-col bg-background">
      <CompanyNavbar />
      <div className="flex-1 pt-20">{children}</div>
      <CompanyFooter />
    </div>
  );
}
